import React from "react";
import { ArrowUpRight, Clock } from "lucide-react";

const Blog = ({ blog }) => {
  const items = blog.items || [];
  if (items.length === 0) return null;

  return (
    <section id="blog" className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
      <div className="text-center mb-14">
        <p className="text-xs sm:text-sm font-secondary font-medium uppercase tracking-[0.2em] text-[#ff014f] mb-3">
          {blog.subtitle}
        </p>
        <h2 className="font-secondary text-3xl sm:text-5xl font-bold text-[#c4cfde]">
          {blog.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((post) => (
          <a
            key={post.id}
            href={post.url || "#blog"}
            target={post.url && post.url.startsWith("http") ? "_blank" : undefined}
            rel={post.url && post.url.startsWith("http") ? "noreferrer" : undefined}
            className="group neu-card rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="overflow-hidden rounded-xl mb-5">
                {post.image ? (
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className="w-full h-48 rounded-xl p-5 flex items-end transition-transform duration-500 group-hover:scale-105"
                    style={{
                      background: `linear-gradient(135deg, ${
                        post.accentFrom || "#ff014f"
                      }35, ${post.accentTo || "#6a67ce"}30), #191c20`,
                    }}
                  >
                    <span className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded bg-black/50 text-white/90">
                      {post.category}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-xs mb-3">
                <span className="font-secondary font-medium uppercase tracking-wider text-[#ff014f]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#878e99]">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
              </div>

              <h3 className="font-secondary text-lg sm:text-xl font-semibold text-[#c4cfde] group-hover:text-[#ff014f] transition-colors leading-snug">
                {post.title}
                <ArrowUpRight className="inline-block w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-[#ff014f]" />
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Blog;
