"use client";

import { useState } from "react";
import styles from "./SignUpForm.module.css";

const DISTRICTS = [
  "Ampara", "Anuradhapura", "Badulla", "Batticaloa", "Colombo",
  "Galle", "Gampaha", "Hambantota", "Jaffna", "Kalutara",
  "Kandy", "Kegalle", "Kilinochchi", "Kurunegala", "Mannar",
  "Matale", "Matara", "Monaragala", "Mullaitivu", "Nuwara Eliya",
  "Polonnaruwa", "Puttalam", "Ratnapura", "Trincomalee", "Vavuniya",
];

const LANGUAGES = ["English", "සිංහල", "தமிழ்"];

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  mobile: "",
  email: "",
  district: "",
  language: "",
  password: "",
};

type FormValues = typeof EMPTY_FORM;
type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const mobile = values.mobile.replace(/[\s-]/g, "");
  const email = values.email.trim();

  if (!values.firstName.trim()) errors.firstName = "Enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Enter your last name.";
  // Sri Lankan mobile numbers: +94 7X XXX XXXX or 07X XXX XXXX
  if (!/^(\+94|0)7\d{8}$/.test(mobile)) {
    errors.mobile = "Enter a valid mobile number, like +94 77 123 4567.";
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address, or leave this blank.";
  }
  if (!values.district) errors.district = "Select your district.";
  if (!values.language) errors.language = "Select a language.";
  if (values.password.length < 8) {
    errors.password = "Use at least 8 characters.";
  }

  return errors;
}

export default function SignUpForm() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = (Object.keys(EMPTY_FORM) as FieldName[]).find(
      (name) => nextErrors[name],
    );
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    // TODO: create the account and send the phone verification code
  }

  function controlProps(name: FieldName) {
    return {
      id: name,
      name,
      value: values[name],
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
      ) => {
        const { value } = event.target;
        setValues((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
      },
    };
  }

  function renderField(
    name: FieldName,
    label: string,
    inputProps: React.InputHTMLAttributes<HTMLInputElement>,
  ) {
    return (
      <div className={styles.field}>
        <label htmlFor={name} className={styles.label}>
          {label}
        </label>
        <input
          type="text"
          {...inputProps}
          {...controlProps(name)}
          className={styles.input}
        />
        {renderError(name)}
      </div>
    );
  }

  function renderSelect(
    name: FieldName,
    label: string,
    placeholder: string,
    options: string[],
  ) {
    return (
      <div className={styles.field}>
        <label htmlFor={name} className={styles.label}>
          {label}
        </label>
        <select
          {...controlProps(name)}
          className={`${styles.input} ${values[name] ? "" : styles.placeholder}`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {renderError(name)}
      </div>
    );
  }

  function renderError(name: FieldName) {
    return (
      errors[name] && (
        <p id={`${name}-error`} className={styles.error}>
          {errors[name]}
        </p>
      )
    );
  }

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Create your account</h1>
      <p className={styles.subtitle}>
        It&apos;s free. We&apos;ll send a code to verify your phone.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.row}>
          {renderField("firstName", "First name", {
            autoComplete: "given-name",
            placeholder: "Kasun",
          })}
          {renderField("lastName", "Last name", {
            autoComplete: "family-name",
            placeholder: "Nilupul",
          })}
        </div>

        {renderField("mobile", "Mobile number", {
          type: "tel",
          autoComplete: "tel",
          placeholder: "+94 7X XXX XXXX",
        })}
        {renderField("email", "Email (optional)", {
          type: "email",
          autoComplete: "email",
          placeholder: "you@example.com",
        })}

        <div className={styles.row}>
          {renderSelect("district", "District", "Select district", DISTRICTS)}
          {renderSelect("language", "Language", "Select language", LANGUAGES)}
        </div>

        {renderField("password", "Password", {
          type: "password",
          autoComplete: "new-password",
          placeholder: "At least 8 characters",
        })}

        <button type="submit" className={styles.submitBtn}>
          Continue
        </button>
      </form>
    </div>
  );
}
