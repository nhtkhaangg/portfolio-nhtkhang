"use client";

import * as React from "react";
import { Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { PORTFOLIO_PROFILE } from "@/lib/portfolio-data";

export default function ContactPage() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.32 }}
      className="mx-auto max-w-[624px] px-6 pt-8 pb-12"
    >
      {/* Header */}
      <section>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight sm:text-[26px]">
            Contact
          </h1>
          <Badge variant="secondary" className="text-xs font-normal">
            <span className="mr-1.5 size-1.5 rounded-full bg-emerald-500" />
            Available
          </Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Let&apos;s connect and build something together.
        </p>
      </section>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-[176px_1fr]">
        {/* Direct Info */}
        <div className="space-y-6">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Email
            </p>
            <div className="mt-2 flex items-center gap-2">
              <Mail className="size-4 text-muted-foreground shrink-0" />
              <span className="truncate text-sm font-medium">
                {PORTFOLIO_PROFILE.email}
              </span>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyEmail}
              className="mt-2.5 h-7 text-xs"
            >
              {copied ? (
                <>
                  <Check className="size-3 text-emerald-500" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="size-3" />
                  Copy email
                </>
              )}
            </Button>
          </div>

          <Separator />

          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Location
            </p>
            <div className="mt-2 flex items-center gap-2 text-sm text-foreground">
              <MapPin className="size-4 text-muted-foreground shrink-0" />
              <span>{PORTFOLIO_PROFILE.location}</span>
            </div>
          </div>
        </div>

        {/* Contact Form Card */}
        <Card className="shadow-xs">
          <CardHeader>
            <CardTitle className="text-base">Send a message</CardTitle>
            <CardDescription className="text-xs">
              Drop a note and {PORTFOLIO_PROFILE.name} will get back to you soon.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submitted ? (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-10 text-center">
                <div className="flex size-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Check className="size-5" />
                </div>
                <p className="mt-3 text-sm font-medium">Message received</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Thanks for reaching out!
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => setSubmitted(false)}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs">
                      Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xs">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="What would you like to talk about?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    required
                  />
                </div>

                <Button type="submit" className="w-full sm:w-auto">
                  <Send className="size-3.5" />
                  Send message
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
