type LinkDomain = {
  id: string;
  isPrimary: boolean;
};

type SelectReviewerLinkDomainsResult<T extends LinkDomain> =
  | { ok: true; domains: T[] }
  | { ok: false; error: string };

/**
 * Picks the requested domains out of the Project's list. The first entry is the
 * email's main button: the sender's chosen main domain, else the Project primary
 * when selected, else the first selected domain in Project order. The primary is
 * not required: senders sometimes want to send only a UAT link.
 */
export function selectReviewerLinkDomains<T extends LinkDomain>(
  projectDomains: T[],
  requestedIds: string[],
  mainDomainId?: string,
): SelectReviewerLinkDomainsResult<T> {
  const requested = new Set(requestedIds);
  const known = new Set(projectDomains.map((domain) => domain.id));

  if ([...requested].some((id) => !known.has(id))) {
    return {
      ok: false,
      error: "One or more domains do not belong to this project.",
    };
  }

  const selected = projectDomains.filter((domain) => requested.has(domain.id));
  if (selected.length === 0) {
    return { ok: false, error: "Choose at least one domain." };
  }

  let main: T | undefined;
  if (mainDomainId) {
    main = selected.find((domain) => domain.id === mainDomainId);
    if (!main) {
      return { ok: false, error: "The main domain must be one of the selected domains." };
    }
  } else {
    main = selected.find((domain) => domain.isPrimary) ?? selected[0]!;
  }

  return {
    ok: true,
    domains: [main, ...selected.filter((domain) => domain !== main)],
  };
}
