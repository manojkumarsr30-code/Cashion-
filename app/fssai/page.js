"use client";

import { AntigravityBackground, PageTransition, ScrollReveal } from "@/components/Motion";

export default function FssaiPage() {
  return (
    <PageTransition className="inner-page legal-page">
      <AntigravityBackground variant="document" />
      <section className="page-hero compact container"><span className="eyebrow">Registration & licence</span><h1>FSSAI details</h1></section>
      <section className="container document-layout"><ScrollReveal className="document-card"><div className="document-top"><span>FSSAI</span><b>PENDING DETAILS</b></div><div className="document-rule" /><dl><div><dt>FSSAI number</dt><dd>Not provided</dd></div><div><dt>Licence type</dt><dd>Not provided</dd></div><div><dt>Business name</dt><dd>Cashion Cloud Kitchen</dd></div><div><dt>Registered address</dt><dd>Not provided</dd></div><div><dt>Validity</dt><dd>Not provided</dd></div></dl><p className="document-note">Registration details have not been supplied. This page does not verify or invent a licence status.</p></ScrollReveal><ScrollReveal className="certificate-placeholder"><div className="scanner" /><span>Certificate</span><strong>Document not supplied</strong><p>Display your certificate here when the official document is available.</p></ScrollReveal></section>
    </PageTransition>
  );
}
