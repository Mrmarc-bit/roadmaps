export const formatAiText = (text) => {
  if (!text) return "";
  let processed = text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-indigo-700 font-bold">$1</strong>')
    .replace(/^### (.*$)/gim, '<h3 class="text-xl font-black text-indigo-900 mt-6 mb-2">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-black text-indigo-900 mt-8 mb-4">$1</h2>')
    .replace(/^\* (.*$)/gim, '<li class="ml-5 list-disc mb-1 text-slate-700">$1</li>')
    .replace(/`(.*?)`/g, '<code class="bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded font-mono text-sm">$1</code>')
    .split('\n').map(line => line.trim() === "" ? "" : `<p class="mb-3 leading-relaxed">${line}</p>`).join('');
  return processed;
};
