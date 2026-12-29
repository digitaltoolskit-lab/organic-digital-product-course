export type Customer = { name: string; email: string; code: string; phone: string };
export type Field = keyof Customer;
export function validate(customer: Customer) {
  const errors: Partial<Record<Field, string>> = {};
  const { code, phone } = customer;
  const name = customer.name.trim(),
    email = customer.email.trim();
  if (
    !name ||
    name.length > 100 ||
    !/^\p{L}[\p{L}\p{M} '\u2019\u02bc\u200c\u200d\p{Pd}]*$/u.test(name)
  )
    errors.name = "Enter your name using letters, spaces, hyphens or apostrophes.";
  const [local = "", domain = ""] = email.split("@");
  if (
    email.length > 254 ||
    local.length > 64 ||
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..") ||
    !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(
      email,
    )
  )
    errors.email = "Enter an email like name@example.com.";
  if (phone.trim()) {
    const digits = phone.replace(/[\s()-]/g, "");
    if (!/^\+[1-9]\d{0,2}$/.test(code)) errors.code = "Use a country code like +91.";
    if (
      code === "+91"
        ? !/^[6-9]\d{9}$/.test(digits)
        : !/^\d{4,14}$/.test(digits) || digits.length + code.length > 16
    )
      errors.phone =
        code === "+91"
          ? "Enter 10 digits starting with 6, 7, 8 or 9."
          : "Check your number without the country code.";
  }
  const corrections: Record<string, string> = {
    "gmial.com": "gmail.com",
    "gamil.com": "gmail.com",
    "gmail.con": "gmail.com",
    "gmai.com": "gmail.com",
    "yahoo.con": "yahoo.com",
    "hotmial.com": "hotmail.com",
    "outlok.com": "outlook.com",
  };
  const suggestion = !errors.email && corrections[domain.toLowerCase()];
  return { errors, suggestion: suggestion ? local + "@" + suggestion : "" };
}
