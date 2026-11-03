type IconName = "home" | "music" | "book" | "calendar" | "heart" | "more" | "back";

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {name === "home" && (
        <path
          d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      )}
      {name === "music" && (
        <>
          <path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <circle cx="6.5" cy="18" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="16.5" cy="16" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.75" />
        </>
      )}
      {name === "book" && (
        <>
          <path
            d="M5 5.2A2.2 2.2 0 0 1 7.2 3H20v16.2H7.2A2.2 2.2 0 0 0 5 21.4z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M5 5.2A2.2 2.2 0 0 1 7.2 3" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <path d="M9 8h7M9 12h7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </>
      )}
      {name === "calendar" && (
        <>
          <rect x="4" y="5" width="16" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <path d="M8 3.5V7M16 3.5V7M4 10h16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </>
      )}
      {name === "heart" && (
        <path
          d="M12 19.2s-6.2-3.9-6.2-8A3.6 3.6 0 0 1 12 8.2 3.6 3.6 0 0 1 18.2 11.2c0 4.1-6.2 8-6.2 8z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      )}
      {name === "more" && (
        <>
          <circle cx="6" cy="12" r="1.35" fill="currentColor" />
          <circle cx="12" cy="12" r="1.35" fill="currentColor" />
          <circle cx="18" cy="12" r="1.35" fill="currentColor" />
        </>
      )}
      {name === "back" && (
        <path
          d="M15 5 8 12l7 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
