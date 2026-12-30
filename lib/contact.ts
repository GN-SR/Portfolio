export const fields = [
  {name:"name", label:"Name", maxLength:80},
  {name:"email", label:"Email", maxLength:254},
  {name:"message", label:"Message", maxLength:2000},
] as const;
export type Field = typeof fields[number]["name"];
export type Errors = Partial<Record<Field,string>>;

export function validate({name,email,message}: Record<Field,string>) {
  const errors: Errors = {};
  if (!name || name.length > 80) errors.name = "Enter a name of up to 80 characters.";
  if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  if (message.length < 10 || message.length > 2000) errors.message = "Enter 10 to 2,000 characters.";
  return errors;
}

export async function deliver({name,email,message}: Record<Field,string>) {
  if (process.env.NODE_ENV !== "production") {
    await new Promise(resolve => setTimeout(resolve, 500));
    return "Preview only. No email was sent.";
  }
  const {send} = await import("@emailjs/browser");
  await send("service_91ssn8g", "template_jjegxdr", {
    from_name:name, from_email:email, to_name:"Guna Swaroop", message,
  }, {publicKey:"VeFeVdEHL9F9_i6xp", limitRate:{throttle:10000}});
  return "Message sent. Thank you!";
}
