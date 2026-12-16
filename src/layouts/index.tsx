import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

/** translate.js 挂在 window 上的全局对象 */
type TranslateAPI = {
  language: { setLocal: (v: string) => void };
  service: { use: (v: string) => void };
  listener: { start: () => void };
  request: { listener: { start: () => void } };
  execute: () => void;
  changeLanguage: (v: string) => void;
};

declare global {
  interface Window {
    translate?: TranslateAPI;
    __trInited?: boolean;
  }
}

export default function Layout() {
  useEffect(() => {
    const tr = window.translate;
    if (!tr || window.__trInited) return;
    window.__trInited = true;
    try {
      tr.language.setLocal("chinese_simplified"); // 当前页面语种
      tr.service.use("client.edge"); // 纯客户端翻译，不依赖服务端
      tr.listener.start(); // 监听 DOM 变化，React 动态内容也能翻
      tr.request.listener.start(); // 监听 ajax 请求
      tr.execute(); // 执行翻译
      const nav = navigator.language?.toLowerCase() || "";
      if (!nav.startsWith("zh")) tr.changeLanguage("english"); // 非中文浏览器自动翻译
    } catch {
      /* 翻译失败时不影响页面其余功能 */
    }
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-zinc-950 text-zinc-300">
      {/* 背景装饰：细网格 + 模糊光斑 */}
      <div aria-hidden className="bg-grid pointer-events-none fixed inset-0" />
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-48 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[140px]" />
        <div className="absolute right-[-160px] top-1/4 h-[380px] w-[380px] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute bottom-[-140px] left-[-140px] h-[340px] w-[340px] rounded-full bg-violet-700/10 blur-[120px]" />
      </div>

      <SiteNav />
      <main className="relative mx-auto w-full max-w-5xl flex-1 px-6 pt-10 sm:px-8 sm:pt-14">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
