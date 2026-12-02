"use client";

import { AntigravityBackground, PageTransition, ScrollReveal } from "@/components/Motion";

export default function GstPage() {
  return (
    <PageTransition className="inner-page legal-page">
      <AntigravityBackground variant="gst" />
      <section className="page-hero compact container"><span className="eyebrow">Tax registration</span><h1>GST details</h1></section>
      <section className="container document-layout"><ScrollReveal className="invoice-card"><div className="invoice-head"><div><span>CASHION CLOUD</span><strong>KITCHEN</strong></div><b>TAX DOCUMENT</b></div><dl><div><dt>GSTIN</dt><dd>Not provided</dd></div><div><dt>Registered business name</dt><dd>Cashion Cloud Kitchen</dd></div><div><dt>Registered address</dt><dd>Not provided</dd></div><div><dt>Applicable GST information</dt><dd>Not provided</dd></div><div><dt>Invoice information</dt><dd>Tax details are available on a real invoice only after registration details are supplied.</dd></div></dl><p className="document-note">No GSTIN or tax rates have been invented on this page.</p></ScrollReveal></section>
    </PageTransition>
  );
}
