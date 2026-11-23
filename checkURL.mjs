// returns an error message if the URL is not allowed, or null if it is fine
export function checkURL(urlString) {
  let parsed;
  try {
    parsed = new URL(urlString);
  } catch (error) {
    return "That is not a valid URL";
  }

  // only normal web addresses
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return "URL must start with http:// or https://";
  }

  // lowercase, and drop a trailing dot ("localhost." is the same as "localhost")
  const host = parsed.hostname.toLowerCase().replace(/\.$/, "");

  // internal-looking names
  if (host === "localhost" || host.endsWith(".localhost") ||
      host.endsWith(".local") || host.endsWith(".internal")) {
    return "That address is not allowed";
  }

  // IPv6 addresses look like [::1]. Easiest to just not allow them
  if (host.startsWith("[")) {
    return "IPv6 addresses are not allowed";
  }

  // raw IPv4 addresses like 192.168.1.1
  const parts = host.split(".");
  const isIPv4 = parts.length === 4 && parts.every(function (part) {
    return /^\d+$/.test(part);
  });

  if (isIPv4) {
    const a = Number(parts[0]);
    const b = Number(parts[1]);

    const isPrivate =
      a === 0 ||                           // 0.x.x.x
      a === 10 ||                          // 10.x.x.x
      a === 127 ||                         // 127.x.x.x (this machine)
      (a === 169 && b === 254) ||          // 169.254.x.x (cloud metadata)
      (a === 172 && b >= 16 && b <= 31) || // 172.16.x.x - 172.31.x.x
      (a === 192 && b === 168);            // 192.168.x.x

    if (isPrivate) {
      return "That address is not allowed";
    }
  }

  return null;
}