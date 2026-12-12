import "./SetupBuilder.css";
import { useEffect, useMemo, useState } from "react";
import { CheckIcon as Check } from "@phosphor-icons/react/dist/csr/Check";
import { CopyIcon as Copy } from "@phosphor-icons/react/dist/csr/Copy";
import { ShieldCheckIcon as ShieldCheck } from "@phosphor-icons/react/dist/csr/ShieldCheck";
import { ArrowRightIcon as ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { currentReleasePair, engines } from "../data/site";

type Mode = "core" | "agent";

/*
 * The code block below follows "Snippet" by Hayden Bleasel (Kibo UI, MIT, listed on 21st.dev):
 * a header bar with the sample's label and a copy button that turns into a check mark after copying.
 * See THIRD_PARTY_NOTICES.md.
 */
function SnippetBlock({ label, language, code }: { label: string; language: string; code: string }) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => { setCopied(false); setStatus(""); }, 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setStatus("Copied to clipboard");
    } catch {
      setStatus("Copy failed. Select the code and copy it manually.");
    }
  };
  return (
    <div className="snippet-react">
      <div className="snippet-react-header">
        <p><span>{label}</span><span className="snippet-react-lang">{language}</span></p>
        <button type="button" onClick={copy} aria-label={`Copy ${label}`}>
          {copied ? <Check size={15} aria-hidden="true" className="done" /> : <Copy size={15} aria-hidden="true" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
        <span className={copied ? "sr-only" : "copy-error"} aria-live="polite">{status}</span>
      </div>
      <pre tabIndex={0} aria-label={label}><code>{code}</code></pre>
    </div>
  );
}

export default function SetupBuilder() {
  const [engineSlug, setEngineSlug] = useState("godot");
  const [mode, setMode] = useState<Mode>("core");
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const engine = useMemo(() => engines.find((item) => item.slug === engineSlug) ?? engines[0], [engineSlug]);

  return (
    <div className="setup-builder" data-hydrated={hydrated}>
      <div className="setup-controls" role="group" aria-label="Configure your Certael installation">
        <label>
          <span>Engine</span>
          <select value={engineSlug} onChange={(event) => setEngineSlug(event.target.value)}>
            {engines.map((item) => <option value={item.slug} key={item.slug}>{item.name} {item.version}</option>)}
          </select>
        </label>
        <fieldset>
          <legend>Protection</legend>
          <div className="choice-group">
            <button type="button" aria-pressed={mode === "core"} onClick={() => setMode("core")}>
              Core{mode === "core" && <Check size={16} aria-hidden="true" />}
            </button>
            <button type="button" aria-pressed={mode === "agent"} onClick={() => setMode("agent")}>
              Core + Agent{mode === "agent" && <Check size={16} aria-hidden="true" />}
            </button>
          </div>
        </fieldset>
      </div>
      <div className="setup-output" aria-live="polite">
        <ul className="setup-meta" aria-label="Selected setup">
          <li>{engine.name}</li>
          <li>{engine.version}</li>
          <li>{mode === "agent" ? "Protected online" : "Authoritative online"}</li>
        </ul>
        <h3>Install {engine.artifact}</h3>
        <ol>
          <li>Download the package and checksum from <a href={currentReleasePair.core.url}>Core {currentReleasePair.core.tag}</a>.</li>
          <li>{engine.installPath}</li>
          <li>Bootstrap a bound session through your authenticated game transport.</li>
          <li>Validate and commit every protected action on the authoritative server.</li>
          {mode === "agent" && <li>Install <a href={currentReleasePair.agent.url}>Agent {currentReleasePair.agent.tag}</a>, register the game's signed public trust material, and register its signed whole-build manifest with Core.</li>}
        </ol>
        <SnippetBlock label={`${engine.name} integration snippet`} language={engine.language} code={engine.snippet} />
        <div className="setup-warning">
          <ShieldCheck size={18} aria-hidden="true" />
          <span><strong>{mode === "agent" ? "Version pair." : "Trust boundary."}</strong>{" "}{mode === "agent"
            ? `Use Core ${currentReleasePair.core.tag} with Agent ${currentReleasePair.agent.tag}. Replace both complete packages. Agent evidence stays advisory.`
            : "The client signature admits bytes. Server-owned game state decides the outcome."}</span>
        </div>
        <a className="button secondary" href={`${import.meta.env.BASE_URL}engines/${engine.slug}/`}>
          Open the complete {engine.name} guide<ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
