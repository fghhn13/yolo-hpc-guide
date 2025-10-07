// 在文件最最最顶上，加上这句咒语！
"use client";

import React from "react";
import { Button } from "@/components/ui/button";

// 这是你原来写的组件逻辑
const CopyBlock = ({ children }: { children: React.ReactNode }) => {
  // 我们稍微优化一下，让它能处理更复杂的代码块内容
  const copy = async () => {
    const textElement = document.createElement('div');
    textElement.innerHTML = children as string;
    const text = textElement.textContent || "";
    
    try {
      await navigator.clipboard.writeText(text);
      // 你甚至可以加一个复制成功的提示
      // alert('Copied!'); 
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="relative group">
      <pre className="bg-zinc-900 text-zinc-100 rounded-xl p-4 overflow-x-auto text-sm border border-zinc-800"><code>{children}</code></pre>
      <Button onClick={copy} size="sm" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition">复制</Button>
    </div>
  );
};

// 把它导出，这样其他文件才能用
export default CopyBlock;