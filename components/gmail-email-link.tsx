export function GmailEmailLink({ email }: { email: string }) {
  const href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex max-w-full items-center rounded-sm text-brand-gold underline-offset-4 hover:underline"
      title={`Email ${email} in Gmail`}
    >
      <span className="truncate">{email}</span>
      <span aria-hidden="true" className="ml-1 text-xs">↗</span>
    </a>
  );
}
