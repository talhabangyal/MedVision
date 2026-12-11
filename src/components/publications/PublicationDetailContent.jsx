"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Calendar,
  Tag,
  Clock,
  User,
  Link2,
  Check,
  Heart,
  MessageCircle,
  Send,
} from "lucide-react";
import { HomeNavbar, secondaryNavLinks } from "@/components/home/HomeNavbar";
import { HomeFooter } from "@/components/home/HomeFooter";
import { LiquidMeshBackdrop } from "@/components/ui";
import { publicationsData } from "./publicationsData";

const initialComments = [
  {
    id: 1,
    author: "Dr. Ayesha Khan",
    role: "Radiologist",
    time: "2 hours ago",
    text: "Great benchmark! Having sub-second MPR in the browser makes bedside consultations much smoother.",
    likes: 12,
    liked: false,
    replies: [
      {
        id: 101,
        author: "Prof. Marcus Thorne",
        role: "Lead AI Scientist",
        time: "1 hour ago",
        text: "Thank you Dr. Khan! WebGL2 Texture3D really unlocked 60 FPS navigation without native installs.",
        likes: 4,
        liked: false,
        replies: [
          {
            id: 1011,
            author: "Dr. Ayesha Khan",
            role: "Radiologist",
            time: "45 mins ago",
            text: "@Prof. Marcus Thorne Agreed! Even 1,000+ slice thoracic CTs load almost instantly.",
            likes: 2,
            liked: false,
            replies: [],
          },
        ],
      },
      {
        id: 102,
        author: "Dr. Sarah Mitchell",
        role: "Clinical Informatics",
        time: "50 mins ago",
        text: "Agreed, our neuroradiology team saw a 40% reduction in review turnaround.",
        likes: 3,
        liked: false,
        replies: [],
      },
      {
        id: 103,
        author: "Dr. Usman Tariq",
        role: "Orthopedic Surgeon",
        time: "40 mins ago",
        text: "Does this work smoothly on hospital tablets as well?",
        likes: 2,
        liked: false,
        replies: [
          {
            id: 1031,
            author: "Prof. Marcus Thorne",
            role: "Lead AI Scientist",
            time: "35 mins ago",
            text: "@Dr. Usman Tariq Yes! It runs at 60 FPS on modern iPadOS and Android tablets.",
            likes: 5,
            liked: false,
            replies: [],
          },
        ],
      },
      {
        id: 105,
        author: "Hira Salman",
        role: "PACS Administrator",
        time: "25 mins ago",
        text: "Integration with our DICOMweb relay took less than an afternoon.",
        likes: 2,
        liked: false,
        replies: [],
      },
      {
        id: 106,
        author: "Dr. Ayesha Khan",
        role: "Radiologist",
        time: "15 mins ago",
        text: "We are rolling it out across all reading rooms next week.",
        likes: 1,
        liked: false,
        replies: [],
      },
      {
        id: 107,
        author: "Zainab Malik",
        role: "Medical Physicist",
        time: "10 mins ago",
        text: "The 16-bit Hounsfield unit fidelity is spot on.",
        likes: 3,
        liked: false,
        replies: [],
      },
    ],
  },
  {
    id: 2,
    author: "Bilal Ahmed",
    role: "Patient",
    time: "45 mins ago",
    text: "The plain-language X-ray explanation helped me understand my report before my doctor appointment.",
    likes: 8,
    liked: false,
    replies: [],
  },
];

function renderWithMentions(text) {
  const parts = text.split(/(@[A-Za-z0-9_.]+(?:\s+[A-Za-z0-9_.]+){0,2})/g);
  return parts.map((part, i) =>
    part.startsWith("@") ? (
      <span key={i} className="text-[#009966] font-semibold">
        {part}
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

export function PublicationDetailContent({ slug }) {
  const publication = publicationsData.find((p) => p.slug === slug);
  const [copied, setCopied] = useState(false);
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState("");
  const [commenterName, setCommenterName] = useState("");
  const [replyTarget, setReplyTarget] = useState(null); // { commentId, replyId, author }
  const [replyText, setReplyText] = useState("");
  const [visibleReplies, setVisibleReplies] = useState({});

  if (!publication) {
    return (
      <div className="relative min-h-screen w-full bg-[#F2F6F4] font-sans antialiased text-[#373435] flex flex-col justify-between">
        <LiquidMeshBackdrop />
        <HomeNavbar links={secondaryNavLinks} />
        <main className="relative z-10 w-full pt-36 pb-20 px-4 text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#373435]">
            Publication Not Found
          </h1>
          <Link
            href="/publications"
            className="liquid-btn-emerald inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Publications</span>
          </Link>
        </main>
        <HomeFooter />
      </div>
    );
  }

  const getShareUrl = () =>
    typeof window !== "undefined" ? window.location.href : "";

  const handleCopyLink = async () => {
    const url = getShareUrl();
    if (url && navigator?.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = (platform) => {
    const url = encodeURIComponent(getShareUrl());
    const text = encodeURIComponent(publication.title);
    const urls = {
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      instagram: `https://www.instagram.com/`,
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    };
    if (urls[platform]) {
      window.open(urls[platform], "_blank", "noopener,noreferrer");
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const entry = {
      id: Date.now(),
      author: commenterName.trim() || "Guest Reader",
      role: "Community",
      time: "Just now",
      text: newComment.trim(),
      likes: 0,
      liked: false,
      replies: [],
    };
    setComments([entry, ...comments]);
    setNewComment("");
  };

  const handleToggleLike = (commentId) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === commentId
          ? { ...c, liked: !c.liked, likes: c.liked ? c.likes - 1 : c.likes + 1 }
          : c
      )
    );
  };

  const toggleLikeRecursive = (replies, replyId) =>
    replies.map((r) => {
      if (r.id === replyId) {
        return { ...r, liked: !r.liked, likes: r.liked ? r.likes - 1 : r.likes + 1 };
      }
      if (r.replies && r.replies.length > 0) {
        return { ...r, replies: toggleLikeRecursive(r.replies, replyId) };
      }
      return r;
    });

  const handleToggleReplyLike = (commentId, replyId) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === commentId
          ? { ...c, replies: toggleLikeRecursive(c.replies, replyId) }
          : c
      )
    );
  };

  const addReplyRecursive = (replies, parentReplyId, newReply) =>
    replies.map((r) => {
      if (r.id === parentReplyId) {
        return { ...r, replies: [...(r.replies || []), newReply] };
      }
      if (r.replies && r.replies.length > 0) {
        return { ...r, replies: addReplyRecursive(r.replies, parentReplyId, newReply) };
      }
      return r;
    });

  const handleAddReply = (e, commentId, parentReplyId = null, targetAuthor = "") => {
    e.preventDefault();
    if (!replyText.trim()) return;
    const prefix = parentReplyId && targetAuthor ? `@${targetAuthor} ` : "";
    const reply = {
      id: Date.now(),
      author: commenterName.trim() || "Guest Reader",
      role: "Community",
      time: "Just now",
      text: `${prefix}${replyText.trim()}`,
      likes: 0,
      liked: false,
      replies: [],
    };
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== commentId) return c;
        if (!parentReplyId) {
          return { ...c, replies: [...c.replies, reply] };
        }
        return { ...c, replies: addReplyRecursive(c.replies, parentReplyId, reply) };
      })
    );
    setReplyText("");
    setReplyTarget(null);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#F2F6F4] font-sans antialiased text-[#373435] flex flex-col justify-between selection:bg-[#009966]/20 selection:text-[#009966]">
      <LiquidMeshBackdrop />
      <HomeNavbar links={secondaryNavLinks} />

      <main className="relative z-10 w-full pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 space-y-10">
        <article className="max-w-6xl mx-auto liquid-glass-shell rounded-[36px] sm:rounded-[44px] p-7 sm:p-12 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/publications"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#009966] hover:text-[#007A52] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Publications</span>
            </Link>

            {/* Shareable Icon-Only Bar */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Copy link"
                title={copied ? "Copied!" : "Copy link"}
                className="w-9 h-9 rounded-full bg-white/75 hover:bg-[#009966] text-[#373435] hover:text-white border border-white/90 shadow-sm flex items-center justify-center transition-all cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#009966] hover:text-white" /> : <Link2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => handleShare("whatsapp")}
                aria-label="Share on WhatsApp"
                title="Share on WhatsApp"
                className="w-9 h-9 rounded-full bg-white/75 hover:bg-[#25D366] text-[#373435] hover:text-white border border-white/90 shadow-sm flex items-center justify-center transition-all cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.344-1.766-.656-3.078-1.328-5.094-4.438-5.25-4.641-.156-.203-1.25-1.656-1.25-3.156s.781-2.25 1.063-2.563c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.516-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.797-.922 1.016-1.234.219-.313.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => handleShare("facebook")}
                aria-label="Share on Facebook"
                title="Share on Facebook"
                className="w-9 h-9 rounded-full bg-white/75 hover:bg-[#1877F2] text-[#373435] hover:text-white border border-white/90 shadow-sm flex items-center justify-center transition-all cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => handleShare("instagram")}
                aria-label="Share on Instagram"
                title="Share on Instagram"
                className="w-9 h-9 rounded-full bg-white/75 hover:bg-[#E4405F] text-[#373435] hover:text-white border border-white/90 shadow-sm flex items-center justify-center transition-all cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => handleShare("twitter")}
                aria-label="Share on X (Twitter)"
                title="Share on X (Twitter)"
                className="w-9 h-9 rounded-full bg-white/75 hover:bg-[#000000] text-[#373435] hover:text-white border border-white/90 shadow-sm flex items-center justify-center transition-all cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#009966]/10 border border-[#009966]/20 font-bold text-[#009966]">
                <Tag className="w-3 h-3" />
                <span>{publication.category}</span>
              </span>
              <span className="inline-flex items-center gap-1 font-medium">
                <Calendar className="w-3.5 h-3.5" />
                <span>{publication.date}</span>
              </span>
              <span className="inline-flex items-center gap-1 font-medium">
                <Clock className="w-3.5 h-3.5" />
                <span>{publication.readTime}</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#373435] leading-tight">
              {publication.title}
            </h1>

            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600">
              <User className="w-4 h-4 text-[#009966]" />
              <span>{publication.author}</span>
            </div>
          </div>

          <div className="relative aspect-[16/9] w-full rounded-[28px] overflow-hidden bg-slate-100 border border-white/80">
            <Image
              src={publication.imageUrl}
              alt={publication.title}
              fill
              sizes="(max-width: 768px) 95vw, 1100px"
              className="object-cover"
            />
          </div>

          <p className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed border-l-4 border-[#009966] pl-4">
            {publication.excerpt}
          </p>

          <div className="space-y-6 pt-2">
            {publication.sections.map((sec, idx) => (
              <section key={idx} className="space-y-2">
                <h2 className="text-lg sm:text-xl font-bold text-[#373435]">
                  {sec.heading}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </article>

        {/* ================= COMMENTS & DISCUSSION SECTION ================= */}
        <section className="max-w-6xl mx-auto liquid-glass-shell rounded-[36px] sm:rounded-[44px] p-7 sm:p-12 space-y-8">
          <div className="flex items-center justify-between border-b border-slate-200/70 pb-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#373435] flex items-center gap-2.5">
              <MessageCircle className="w-5 h-5 text-[#009966]" />
              <span>Discussion ({comments.length})</span>
            </h2>
          </div>

          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input
                type="text"
                value={commenterName}
                onChange={(e) => setCommenterName(e.target.value)}
                placeholder="Your name (optional)"
                className="liquid-glass-input px-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
              />
              <div className="sm:col-span-3 flex gap-2">
                <input
                  type="text"
                  required
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="liquid-glass-input flex-1 px-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  className="liquid-btn-emerald px-5 py-3 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Send className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">Post</span>
                </button>
              </div>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-5">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className="liquid-glass-card p-5 rounded-3xl space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#009966]/15 border border-[#009966]/25 flex items-center justify-center text-xs font-bold text-[#009966]">
                      {comment.author.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#373435]">
                        {comment.author}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {comment.role} • {comment.time}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {renderWithMentions(comment.text)}
                </p>

                {/* Like & Reply Actions */}
                <div className="flex items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => handleToggleLike(comment.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer transition-colors ${
                      comment.liked
                        ? "text-[#ED3237]"
                        : "text-slate-500 hover:text-[#ED3237]"
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${comment.liked ? "fill-current" : ""}`}
                    />
                    <span>{comment.likes}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setReplyTarget(
                        replyTarget?.commentId === comment.id && !replyTarget?.replyId
                          ? null
                          : { commentId: comment.id, replyId: null, author: comment.author }
                      );
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#009966] cursor-pointer transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Reply</span>
                  </button>
                </div>

                {/* Inline Reply Input for Main Comment */}
                {replyTarget?.commentId === comment.id && !replyTarget?.replyId && (
                  <form
                    onSubmit={(e) => handleAddReply(e, comment.id)}
                    className="flex gap-2 pt-2 pl-4 border-l-2 border-[#009966]/30"
                  >
                    <input
                      type="text"
                      required
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={`Reply to ${comment.author}...`}
                      className="liquid-glass-input flex-1 px-3.5 py-2 rounded-xl text-xs text-[#373435] placeholder:text-slate-400"
                    />
                    <button
                      type="submit"
                      className="liquid-btn-emerald px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
                    >
                      <span className="relative z-10">Reply</span>
                    </button>
                  </form>
                )}

                {/* Nested Replies (1 shown initially, +5 on View more, View less) */}
                {comment.replies.length > 0 && (() => {
                  const renderThread = (repliesList, keyId) => {
                    const limit = visibleReplies[keyId] || 1;
                    const shownReplies = repliesList.slice(0, limit);
                    const remaining = repliesList.length - limit;

                    return (
                      <div className="relative pt-2 pl-4 sm:pl-6">
                        {/* Continuous Twitter/X-style vertical thread line */}
                        <div className="absolute left-4 sm:left-6 top-2 bottom-4 w-0.5 bg-[#009966]/25 rounded-full" />

                        <div className="space-y-3 pl-5">
                          {shownReplies.map((reply) => (
                            <div key={reply.id} className="space-y-2">
                              <div className="relative bg-white/65 rounded-2xl p-3.5 space-y-1.5 border border-white/80">
                                {/* Horizontal branch connector */}
                                <div className="absolute -left-5 top-5 w-5 h-0.5 bg-[#009966]/25" />

                                <div className="flex items-center gap-2">
                                  <div className="w-6 h-6 rounded-full bg-[#009966]/15 border border-[#009966]/25 flex items-center justify-center text-[10px] font-bold text-[#009966] shrink-0">
                                    {reply.author.charAt(0).toUpperCase()}
                                  </div>
                                  <p className="text-xs font-bold text-[#373435]">
                                    {reply.author}{" "}
                                    <span className="font-normal text-slate-400">
                                      • {reply.time}
                                    </span>
                                  </p>
                                </div>
                                <p className="text-xs text-slate-700 leading-relaxed">
                                  {renderWithMentions(reply.text)}
                                </p>
                                <div className="flex items-center gap-4 pt-0.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleToggleReplyLike(comment.id, reply.id)
                                    }
                                    className={`inline-flex items-center gap-1 text-[11px] font-bold cursor-pointer transition-colors ${
                                      reply.liked
                                        ? "text-[#ED3237]"
                                        : "text-slate-500 hover:text-[#ED3237]"
                                    }`}
                                  >
                                    <Heart
                                      className={`w-3 h-3 ${reply.liked ? "fill-current" : ""}`}
                                    />
                                    <span>{reply.likes}</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setReplyTarget(
                                        replyTarget?.replyId === reply.id
                                          ? null
                                          : { commentId: comment.id, replyId: reply.id, author: reply.author }
                                      );
                                    }}
                                    className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-[#009966] cursor-pointer transition-colors"
                                  >
                                    <MessageCircle className="w-3 h-3" />
                                    <span>Reply</span>
                                  </button>
                                </div>
                              </div>

                              {/* Inline Reply Input for this specific Reply */}
                              {replyTarget?.commentId === comment.id &&
                                replyTarget?.replyId === reply.id && (
                                  <form
                                    onSubmit={(e) =>
                                      handleAddReply(e, comment.id, reply.id, reply.author)
                                    }
                                    className="flex gap-2 pl-4 border-l-2 border-[#009966]/30"
                                  >
                                    <input
                                      type="text"
                                      required
                                      value={replyText}
                                      onChange={(e) => setReplyText(e.target.value)}
                                      placeholder={`Reply to @${reply.author}...`}
                                      className="liquid-glass-input flex-1 px-3.5 py-2 rounded-xl text-xs text-[#373435] placeholder:text-slate-400"
                                    />
                                    <button
                                      type="submit"
                                      className="liquid-btn-emerald px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
                                    >
                                      <span className="relative z-10">Reply</span>
                                    </button>
                                  </form>
                                )}

                              {/* Nested Child Replies linked directly from this Reply */}
                              {reply.replies &&
                                reply.replies.length > 0 &&
                                renderThread(reply.replies, `reply-${reply.id}`)}
                            </div>
                          ))}

                          {repliesList.length > 1 && (
                            <div className="flex items-center gap-4 pt-1">
                              {remaining > 0 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setVisibleReplies((prev) => ({
                                      ...prev,
                                      [keyId]: limit + 5,
                                    }))
                                  }
                                  className="text-xs font-bold text-[#009966] hover:text-[#007A52] cursor-pointer"
                                >
                                  {limit === 1
                                    ? `View more (${remaining} ${remaining === 1 ? "reply" : "replies"})`
                                    : `View more (${remaining} more)`}
                                </button>
                              )}
                              {limit > 1 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setVisibleReplies((prev) => ({
                                      ...prev,
                                      [keyId]: 1,
                                    }))
                                  }
                                  className="text-xs font-bold text-slate-500 hover:text-[#373435] cursor-pointer"
                                >
                                  View less
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  };

                  return renderThread(comment.replies, `comment-${comment.id}`);
                })()}
              </div>
            ))}
          </div>
        </section>
      </main>

      <HomeFooter />
    </div>
  );
}
