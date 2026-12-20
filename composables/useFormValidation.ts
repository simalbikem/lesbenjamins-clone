/**
 * Small form validation helper. Each field gets a list of rules; a rule
 * returns an error message or true. Errors show after a field is touched
 * or after the first submit.
 */
import type { Ref } from 'vue'

export type Rule = (value: string) => string | true
export type Schema<T extends Record<string, string>> = { [K in keyof T]?: Rule[] }

export const rules = {
  required: (message = 'This field is required.'): Rule => (v) => v.trim() !== '' || message,
  email: (message = 'Please enter a valid e-mail address.'): Rule => (v) => v.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || message,
  minLength: (min: number, message?: string): Rule => (v) => v.length >= min || (message ?? `Must be at least ${min} characters.`),
  pattern: (regex: RegExp, message: string): Rule => (v) => v.trim() === '' || regex.test(v.replace(/\s/g, '')) || message,
  sameAs: (other: () => string, message = 'Values do not match.'): Rule => (v) => v === other() || message,
}

export function useFormValidation<T extends Record<string, string>>(form: Ref<T>, schema: Schema<T>) {
  const touched = ref<Partial<Record<keyof T, boolean>>>({}) as Ref<Partial<Record<keyof T, boolean>>>
  const submitted = ref(false)

  function errorFor(field: keyof T): string | null {
    for (const rule of schema[field] ?? []) {
      const result = rule(String(form.value[field] ?? ''))
      if (result !== true) return result
    }
    return null
  }

  const errors = computed(() => {
    const result: Partial<Record<keyof T, string | null>> = {}
    for (const field of Object.keys(schema) as Array<keyof T>) {
      result[field] = submitted.value || touched.value[field] ? errorFor(field) : null
    }
    return result
  })

  const isValid = computed(() => (Object.keys(schema) as Array<keyof T>).every((field) => errorFor(field) === null))

  function touch(field: keyof T): void {
    touched.value = { ...touched.value, [field]: true }
  }

  /** Marks the form as submitted and returns whether it is valid. */
  function validate(): boolean {
    submitted.value = true
    return isValid.value
  }

  function reset(): void {
    touched.value = {}
    submitted.value = false
  }

  return { errors, isValid, touch, validate, reset }
}
