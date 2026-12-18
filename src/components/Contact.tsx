import { useState, type FormEvent } from 'react';
import { Mail, Linkedin, Github, FileText, Send, Copy, Check, ExternalLink, Loader2, AlertCircle, Download } from 'lucide-react';
import { profileInfo } from '../data/journey';
import { resumeVersionOrder, resumeVersions } from '../data/resume';

interface ContactProps {
  onOpenResume: () => void;
}

export function Contact({ onOpenResume }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [website, setWebsite] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = () => {
    void navigator.clipboard.writeText(profileInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getMailtoUrl = () => {
    const subject = encodeURIComponent(
      formData.subject ? `[Portfolio] ${formData.subject}` : `[Portfolio] Contact de ${formData.name || 'Visiteur'}`
    );
    const body = encodeURIComponent(
      `Nom / entreprise : ${formData.name}\nE-mail : ${formData.email}\n\nMessage :\n${formData.message}`
    );
    return `mailto:${profileInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Honeypot anti-spam : un visiteur humain ne remplit jamais ce champ.
    if (website.trim()) {
      setFormSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profileInfo.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          'Portfolio': 'Ismaila TRAORE — BUT GEII ESE',
          'Nom / entreprise': formData.name,
          email: formData.email,
          _replyto: formData.email,
          'Objet': formData.subject || 'Prise de contact depuis le portfolio',
          'Message': formData.message,
          'Date d’envoi': new Date().toLocaleString('fr-FR', {
            dateStyle: 'long',
            timeStyle: 'short',
          }),
          'Page source': window.location.href,
          _subject: formData.subject
            ? `[ISMAILA TRAORE • PORTFOLIO] ${formData.subject} — ${formData.name}`
            : `[ISMAILA TRAORE • PORTFOLIO] Nouveau contact — ${formData.name}`,
          _template: 'box',
        }),
      });

      const result = await response.json();

      const submissionAccepted =
        response.ok && result?.success !== false && result?.success !== 'false';

      if (submissionAccepted) {
        setFormSubmitted(true);
      } else {
        throw new Error(result.message || "Erreur de transmission");
      }
    } catch (err) {
      console.warn("Envoi via le formulaire indisponible, recours possible au logiciel de messagerie :", err);
      // If FormSubmit fails or network is blocked, propose direct mailto
      setErrorMessage(
        "L’envoi par le formulaire n’a pas abouti. Vous pouvez ouvrir votre logiciel de messagerie avec le message déjà préparé."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-[#080B12] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#168FFF]/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111927] border border-[#1E293B] mb-3">
            <span className="w-2 h-2 rounded-full bg-[#168FFF]" />
            <span className="text-xs font-mono tracking-widest text-[#22D3EE] uppercase font-semibold">
              ME CONTACTER
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Échangeons sur une opportunité.
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] mt-3">
            Une opportunité en alternance, un projet ou un échange autour de l’électronique et des systèmes embarqués ? N’hésitez pas à me contacter.
          </p>
        </div>

        <div className="space-y-8">
          
          {/* Left Column: Direct channels & Quick Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Email Card with Copy button */}
            <div className="md:col-span-2 lg:col-span-2 p-6 rounded-2xl bg-[#0E1420] border border-[#1E293B] hover:border-[#168FFF]/50 transition-colors">
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#111927] border border-[#1E293B] flex items-center justify-center text-[#168FFF]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-[#94A3B8]">
                      ADRESSE E-MAIL
                    </span>
                    <h3 className="text-sm sm:text-base font-mono font-semibold text-white">
                      {profileInfo.email}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-[#111927] hover:bg-[#1E293B] text-[#94A3B8] hover:text-[#22D3EE] border border-[#1E293B] transition-colors"
                  title="Copier l’adresse e-mail"
                  aria-label={copied ? "Adresse e-mail copiée" : "Copier l’adresse e-mail"}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="pt-3 border-t border-[#1E293B]/70 flex justify-between items-center text-xs">
                <a
                  href={`mailto:${profileInfo.email}`}
                  className="text-[#168FFF] hover:text-[#22D3EE] font-medium flex items-center gap-1"
                >
                  <span>Envoyer directement via votre messagerie</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Social & Professional Links */}
            <div className="contents">
              {/* LinkedIn */}
              <a
                href={profileInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-5 rounded-2xl bg-[#0E1420] border border-[#1E293B] hover:border-[#168FFF]/60 hover:bg-[#111927] transition-all duration-200 group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#111927] border border-[#1E293B] flex items-center justify-center text-[#168FFF] group-hover:text-[#22D3EE] mb-3">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div className="text-xs font-mono text-[#94A3B8]">RÉSEAU PRO</div>
                <div className="text-sm font-bold text-white group-hover:text-[#22D3EE] flex items-center justify-between mt-0.5">
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#94A3B8]" />
                </div>
                <div className="text-[11px] font-mono text-[#94A3B8]/85 mt-1 truncate">
                  in/ismaila-traore-3658b72b9
                </div>
              </a>

              {/* GitHub */}
              <a
                href={profileInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-5 rounded-2xl bg-[#0E1420] border border-[#1E293B] hover:border-[#168FFF]/60 hover:bg-[#111927] transition-all duration-200 group"
              >
                <div className="w-9 h-9 rounded-lg bg-[#111927] border border-[#1E293B] flex items-center justify-center text-[#168FFF] group-hover:text-[#22D3EE] mb-3">
                  <Github className="w-4 h-4" />
                </div>
                <div className="text-xs font-mono text-[#94A3B8]">CODE SOURCE</div>
                <div className="text-sm font-bold text-white group-hover:text-[#22D3EE] flex items-center justify-between mt-0.5">
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#94A3B8]" />
                </div>
                <div className="text-[11px] font-mono text-[#94A3B8]/85 mt-1 truncate">
                  github.com/ismailatra02-beep
                </div>
              </a>
            </div>

            {/* CV Access Card */}
            <div className="md:col-span-2 lg:col-span-2 lg:col-start-2 p-5 rounded-2xl bg-[#111927] border border-[#168FFF]/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#080B12] border border-[#1E293B] flex items-center justify-center text-[#22D3EE]">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Curriculum Vitae</h4>
                  <p className="text-xs font-mono text-[#94A3B8]">Deux versions : BUT3 (12 mois) ou cycle ingénieur (36 mois)</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={onOpenResume}
                  className="px-4 py-2 text-xs font-mono font-medium text-white bg-[#168FFF] hover:bg-[#168FFF]/90 rounded-lg transition-colors glow-electric-subtle"
                >
                  Consulter
                </button>
                {resumeVersionOrder.map((id) => (
                  <a
                    key={id}
                    href={resumeVersions[id].pdfUrl}
                    download={resumeVersions[id].fileName}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-medium text-[#22D3EE] bg-[#080B12] hover:bg-[#0E1420] border border-[#168FFF]/40 hover:border-[#168FFF] rounded-lg transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    {resumeVersions[id].label} (PDF)
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Direct Contact Form */}
          <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-2xl bg-[#0E1420] border border-[#1E293B]">
            {formSubmitted ? (
              <div className="py-12 text-center space-y-4" role="status" aria-live="polite">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Message envoyé</h3>
                <p className="text-sm text-[#94A3B8] max-w-lg mx-auto leading-relaxed">
                  Merci. Votre message a été transmis à <span className="text-[#22D3EE] font-mono font-medium">{profileInfo.email}</span>.
                </p>

                <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                      setWebsite('');
                    }}
                    className="px-4 py-2 text-xs font-mono text-white bg-[#111927] hover:bg-[#1E293B] border border-[#1E293B] hover:border-[#168FFF] rounded-lg transition-colors"
                  >
                    Envoyer un autre message
                  </button>

                  <a
                    href={getMailtoUrl()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono text-[#22D3EE] bg-[#080B12] hover:bg-[#111927] border border-[#1E293B] rounded-lg transition-colors"
                  >
                    <span>Ouvrir dans mon logiciel de messagerie</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" aria-busy={isSubmitting}>
                <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Site web</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                {errorMessage && (
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 space-y-2" role="alert">
                    <div className="flex items-center gap-2 font-medium">
                      <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Transmission directe</span>
                    </div>
                    <p className="leading-relaxed">{errorMessage}</p>
                    <div>
                      <a
                        href={getMailtoUrl()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 text-white font-mono text-[11px] font-semibold transition-colors"
                      >
                        <span>Ouvrir ma messagerie avec le message déjà rédigé</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-mono text-[#94A3B8]">
                      Votre nom / entreprise *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                      placeholder="Ex. : Jean Dupont — entreprise / fonction"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#080B12] border border-[#1E293B] focus:border-[#168FFF] focus:outline-none text-sm text-white placeholder-[#94A3B8]/65 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-mono text-[#94A3B8]">
                      Votre e-mail *
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder="nom@entreprise.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#080B12] border border-[#1E293B] focus:border-[#168FFF] focus:outline-none text-sm text-white placeholder-[#94A3B8]/65 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-mono text-[#94A3B8]">
                    Objet de votre demande
                  </label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    placeholder="Proposition d’alternance / projet / échange technique"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#080B12] border border-[#1E293B] focus:border-[#168FFF] focus:outline-none text-sm text-white placeholder-[#94A3B8]/65 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-mono text-[#94A3B8]">
                    Votre message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    aria-describedby="contact-privacy"
                    required
                    rows={4}
                    placeholder="Bonjour Ismaila, nous avons consulté votre portfolio et souhaitons échanger au sujet d’une opportunité…"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#080B12] border border-[#1E293B] focus:border-[#168FFF] focus:outline-none text-sm text-white placeholder-[#94A3B8]/65 transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    id="contact-submit-btn"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#168FFF] hover:bg-[#168FFF]/90 disabled:opacity-70 disabled:cursor-not-allowed rounded-lg glow-electric-subtle transition-all duration-200 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Envoi en cours…</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Envoyer</span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#94A3B8] gap-2 pt-1">
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>Destinataire : <strong className="text-gray-200">{profileInfo.email}</strong></span>
                    </span>
                    <a
                      href={getMailtoUrl()}
                      className="text-[#22D3EE] hover:underline flex items-center gap-1"
                    >
                      <span>Ou ouvrir votre messagerie</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <p id="contact-privacy" className="text-[11px] leading-5 text-[#8492A6]">
                    Les informations saisies servent uniquement à répondre à votre message. Le formulaire utilise FormSubmit pour acheminer votre message vers mon adresse e-mail. N’indiquez aucune donnée sensible. Vous pouvez aussi utiliser directement le lien e-mail ci-dessus.
                  </p>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
