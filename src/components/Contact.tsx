'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section border-t border-[#262626]" aria-labelledby="contact-heading">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left column */}
          <div>
            <p className="text-small mb-4" id="contact-heading">联系方式</p>
            <h2 className="text-heading mb-6">
              让我们一起<br />合作吧
            </h2>
            <p className="text-body mb-8">
              有项目想法？我很乐意听听。发送给我消息，
              让我们共同创造出色的作品。
            </p>

            <div className="space-y-6">
              <div>
                <p className="text-small mb-2">邮箱</p>
                <a
                  href="mailto:jamin@example.com"
                  className="text-lg hover:text-[#a3a3a3] transition-colors focus-visible:text-[#a3a3a3]"
                >
                  jamin@example.com
                </a>
              </div>

              <div>
                <p className="text-small mb-2">位置</p>
                <p className="text-lg">中国 · 上海</p>
              </div>

              <div>
                <p className="text-small mb-4">社交媒体</p>
                <nav aria-label="社交媒体链接">
                  <ul className="flex gap-4">
                    {['GitHub', 'LinkedIn', '微信'].map((social) => (
                      <li key={social}>
                        <a
                          href="#"
                          className="text-[#a3a3a3] hover:text-white transition-colors focus-visible:text-white"
                        >
                          {social}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
          </div>

          {/* Right column - Form */}
          <div>
            {submitted ? (
              <div className="h-full flex items-center justify-center" role="alert" aria-live="polite">
                <div className="text-center">
                  <div className="text-5xl mb-4" aria-hidden="true">✓</div>
                  <h3 className="text-2xl font-medium mb-2">消息已发送！</h3>
                  <p className="text-[#a3a3a3]">感谢您的来信，我会尽快回复。</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" aria-label="联系表单">
                <div>
                  <label htmlFor="name" className="block text-sm text-[#a3a3a3] mb-2">
                    姓名
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-[#262626] focus:border-white focus:outline-none transition-colors"
                    placeholder="您的姓名"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-[#a3a3a3] mb-2">
                    邮箱
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-[#262626] focus:border-white focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-[#a3a3a3] mb-2">
                    消息内容
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-0 py-3 bg-transparent border-0 border-b border-[#262626] focus:border-white focus:outline-none transition-colors resize-none"
                    placeholder="请告诉我您的项目..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full justify-center mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      发送中...
                    </>
                  ) : (
                    <>
                      发送消息
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
