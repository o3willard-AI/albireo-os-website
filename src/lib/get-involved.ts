import { openSource } from "../content/open-source";

export type GetInvolved = {
  text: string;
  button?: { label: string; href: string };
};

/** The repository button appears only once a repository address is set. */
export function getInvolved(repositoryUrl: string): GetInvolved {
  const href = repositoryUrl.trim();
  if (!href) return { text: openSource.getInvolved.withoutRepository.text };
  return {
    text: openSource.getInvolved.withRepository.text,
    button: { label: openSource.getInvolved.withRepository.button, href },
  };
}
