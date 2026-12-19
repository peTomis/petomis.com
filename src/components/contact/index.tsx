// External libraries
import React, { useReducer, useState } from "react"
import { useForm } from "@formspree/react"

// Hooks
import { useTranslation } from "next-i18next/pages"

// Config
import { contactEmail, externalLinks } from "@/config/site"

// Utils
import { WebsiteSection, sectionContainer } from "@/utils"

// Atoms
import SectionDivider from "@/ui/atoms/section-divider"

// Icons
import GitHub from "@/ui/icons/social/github"
import Linkedin from "@/ui/icons/social/linkedin"

// Molecules
import FormInput from "@/ui/molecules/form-input"

// Shows a URL without its scheme ("github.com/peTomis").
const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "")

const contactLinks = [
  {
    href: `mailto:${contactEmail}`,
    label: contactEmail,
    external: false,
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    href: externalLinks.github,
    label: displayUrl(externalLinks.github),
    external: true,
    icon: <GitHub />,
  },
  {
    href: externalLinks.linkedin,
    label: displayUrl(externalLinks.linkedin),
    external: true,
    icon: <Linkedin />,
  },
]

type State = {
  name: string
  email: string
  message: string
  errors: {
    name: boolean
    email: boolean
    message: boolean
  }
}

type Action =
  | { type: "setName"; payload: string }
  | { type: "setEmail"; payload: string }
  | { type: "setMessage"; payload: string }
  | {
      type: "setErrors"
      payload: { name: boolean; email: boolean; message: boolean }
    }

const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
// Unicode-aware so accented/international names (e.g. "Giosuè", "O'Brien") validate.
const nameRegex = /^[\p{L}\s'-]*$/u

const isValidEmail = (value: string) =>
  emailRegex.test(value) && value.length > 0
const isValidName = (value: string) => nameRegex.test(value.trim()) && value.trim().length > 0
const isValidMessage = (value: string) => value.trim().length > 0

const initialState = {
  name: "",
  email: "",
  message: "",
  errors: { name: false, email: false, message: false },
}

const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case "setName":
      return { ...state, name: action.payload }
    case "setEmail":
      return { ...state, email: action.payload }
    case "setMessage":
      return { ...state, message: action.payload }
    case "setErrors":
      return { ...state, errors: action.payload }
    default:
      return state
  }
}

const GetInTouch = () => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { name, email, message, errors } = state
  const { t } = useTranslation("home")
  const [formState, submitEmail] = useForm("xbjvjwln")
  const [honeypot, setHoneypot] = useState("")

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const newErrors = {
      name: !isValidName(name),
      email: !isValidEmail(email),
      message: !isValidMessage(message),
    }
    dispatch({ type: "setErrors", payload: newErrors })
    if (newErrors.name || newErrors.email || newErrors.message) {
      return
    }

    // Network and server failures come back in formState.errors: the
    // Formspree client never throws. The honeypot is forwarded so Formspree
    // can filter submissions server-side.
    await submitEmail({
      name: name.trim(),
      email,
      message,
      _gotcha: honeypot,
    })
  }

  return (
    <section
      id={WebsiteSection.CONTACT}
      aria-labelledby="contact-title"
      className="relative pb-[150px] split:pt-[140px]"
    >
      <SectionDivider />
      <div
        className={`${sectionContainer} grid items-start gap-14 split:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] split:gap-24`}
      >
        <div>
          <h2 id="contact-title" className="statement text-center split:text-left">
            {t("contact.title")} <b>{t("contact.titleAccent")}</b>.
          </h2>
          <p className="max-w-[460px] mx-auto mt-6 mb-0 text-center text-[16px] font-light leading-[1.65] text-ink-label [text-wrap:balance] split:mx-0 split:text-left split:text-[17px] split:[text-wrap:wrap]">
            {t("contact.subtitle")}
          </p>
          <div className="mt-12">
            <p id="contact-links" className="label m-0">
              {t("contact.linksLabel")}
            </p>
            <ul aria-labelledby="contact-links" className="grid gap-2.5 mt-[18px] mb-0 p-0 list-none">
              {contactLinks.map(({ href, label, icon, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex items-center gap-4 min-h-12 text-[16px] font-light text-ink-body transition-colors duration-300 hover:text-white split:text-[17px]"
                  >
                    <span aria-hidden="true" className="reach-orb">
                      <span className="w-[18px] h-[18px]">{icon}</span>
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form
          id="contact-form"
          onSubmit={handleSubmit}
          noValidate
          className="relative split:pt-3.5"
        >
          {formState.succeeded ? (
            <div
              role="status"
              aria-live="polite"
              className="flex flex-col items-center justify-center gap-4 min-h-[300px] text-center"
            >
              <span className="reach-orb w-[60px] h-[60px]">
                <svg
                  aria-hidden="true"
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <h3 className="m-0 text-[26px] font-light text-ink">
                {t("contact.thankMailTitle")}
              </h3>
              <p className="max-w-[280px] m-0 text-[15px] font-light leading-[1.6] text-ink-label">
                {t("contact.thankMailText")}
              </p>
            </div>
          ) : (
            <div className="grid gap-9">
              <input
                id="contact-company"
                name="_gotcha"
                type="text"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute h-px w-px overflow-hidden -left-[9999px]"
              />
              <div className="grid gap-8 split:grid-cols-2">
                <FormInput
                  name="name"
                  error={errors.name}
                  errorMessage={t("contact.errors.name")}
                  label={t("contact.name")}
                  onChange={(s) => dispatch({ type: "setName", payload: s })}
                  placeholder={t("contact.namePlaceholder")}
                  autoComplete="name"
                  maxLength={100}
                />
                <FormInput
                  name="email"
                  error={errors.email}
                  errorMessage={t("contact.errors.email")}
                  label={t("contact.email")}
                  onChange={(s) => dispatch({ type: "setEmail", payload: s })}
                  placeholder={t("contact.emailPlaceholder")}
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                />
              </div>
              <FormInput
                name="message"
                error={errors.message}
                errorMessage={t("contact.errors.message")}
                label={t("contact.message")}
                onChange={(s) => dispatch({ type: "setMessage", payload: s })}
                placeholder={t("contact.messagePlaceholder")}
                type="area"
                maxLength={2000}
              />
              {/* Reversed so the send link sits at the right edge, with the
                  status line to its left. */}
              <div className="flex flex-row-reverse flex-wrap items-center gap-x-6 gap-y-3">
                <button
                  type="submit"
                  disabled={formState.submitting}
                  className="trail trail-lead"
                >
                  {t("contact.submit")}
                </button>
                <p
                  role="status"
                  aria-live="polite"
                  className="empty:hidden m-0 text-[14px] text-ink-label"
                >
                  {formState.submitting
                    ? t("contact.sending")
                    : formState.errors !== null
                      ? t("contact.submitError")
                      : ""}
                </p>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default GetInTouch
