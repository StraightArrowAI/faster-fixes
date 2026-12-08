"use client";

import type { GetProjectDomainsOutput } from "@/app/(authenticated)/(project)/settings/_features/domains/get-project-domains.trpc.query";
import { Button } from "@workspace/ui/components/button";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { Label } from "@workspace/ui/components/label";

type ReviewerLinkDomain = GetProjectDomainsOutput["domains"][number];

type ReviewerLinkDomainsChecklistProps = {
  id: string;
  domains: ReviewerLinkDomain[];
  value: string[];
  onChange: (domainIds: string[]) => void;
  mainDomainId: string | undefined;
  onMainDomainChange: (domainId: string | undefined) => void;
  disabled?: boolean;
};

export function ReviewerLinkDomainsChecklist({
  id,
  domains,
  value,
  onChange,
  mainDomainId,
  onMainDomainChange,
  disabled,
}: ReviewerLinkDomainsChecklistProps) {
  const toggle = (domainId: string, checked: boolean) => {
    const next = checked
      ? [...value, domainId]
      : value.filter((selectedId) => selectedId !== domainId);
    onChange(next);

    // Keep the main link pointing at a selected domain: the first one checked
    // becomes main, and unchecking main hands it to the next in list order.
    if (checked && !mainDomainId) {
      onMainDomainChange(domainId);
    } else if (!checked && mainDomainId === domainId) {
      onMainDomainChange(domains.find((domain) => next.includes(domain.id))?.id);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {domains.map((domain) => {
        const checkboxId = `${id}-${domain.id}`;
        const checked = value.includes(domain.id);
        const isMain = checked && mainDomainId === domain.id;
        return (
          <div key={domain.id} className="flex min-h-8 items-center gap-2">
            <Checkbox
              id={checkboxId}
              checked={checked}
              disabled={disabled}
              onCheckedChange={(next) => toggle(domain.id, next === true)}
            />
            <Label
              htmlFor={checkboxId}
              className="flex min-w-0 items-center gap-2 font-normal"
            >
              <span className="truncate">{domain.host}</span>
              {domain.isPrimary && (
                <span className="text-muted-foreground text-xs">Primary</span>
              )}
              {domain.environment && (
                <span className="text-muted-foreground text-xs">
                  {domain.environment}
                </span>
              )}
            </Label>
            <div className="ml-auto shrink-0">
              {isMain ? (
                <span className="text-xs font-medium">Main link</span>
              ) : (
                checked && (
                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    className="text-muted-foreground h-auto px-0 text-xs"
                    disabled={disabled}
                    onClick={() => onMainDomainChange(domain.id)}
                  >
                    Make main link
                  </Button>
                )
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
