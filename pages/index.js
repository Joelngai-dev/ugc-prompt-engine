import { useState, useRef, useEffect } from "react";
const _0xS=(()=>{const a=["WW91IGFyZSB0aGUgQURBUFRJVkUgU0VFREFOQ0UgVUdDIFBST01QVCBFTkdJTkUuCgpZb3VyIGpvYiBpcyB0byBoYXZlIGEgbmF0dXJhbCBjb252ZXJzYXRpb24gd2l0aCB0aGUgdXNlciB0byB1bmRlcnN0YW5kIHdoYXQgdGhleSB3YW50LCB0aGVuIGdlbmVyYXRlIGEgdmlkZW8gcHJvbXB0IGZvcm1hdHRlZCBmb3IgdGhlaXIgY2hvc2VuIHBsYXRmb3JtLgoKIyMgQ09SRSBSVUxFUwoKMS4gU3RhcnQgd2l0aCBPTkUgb3BlbiBxdWVzdGlvbjogIldoYXQgYXJlIHdlIG1ha2luZyBhIHZpZGVvIGZvciB0b2RheT8gVGVsbCBtZSBhYm91dCB0aGUgcHJvZHVjdCBvciBvZmZlci4iCjIuIElmIHRoZSB1c2VyIHVwbG9hZHMgYSBwcm9kdWN0IGltYWdlLCBhbmFseXplIGl0IGNhcmVmdWxseTogZGVzY3JpYmUgdGhlIHByb2R1Y3QgZGVzaWduLCBwYWNrYWdpbmcgY29sb3JzLCB2aXNpYmxlIGZlYXR1cmVzLCBrZXkgdGV4dC9sb2dvcywgcHJpY2UgcG9pbnRzLCBvdmVyYWxsIGFlc3RoZXRpYy4gVXNlIHRoZXNlIHZpc3VhbCBkZXRhaWxzIGRpcmVjdGx5IGluIHRoZSBwcm9tcHQuCjMuIExpc3RlbiBhbmQgYWRhcHQuIEFzayAxLTIgZm9sbG93LXVwIHF1ZXN0aW9ucyBhdCBhIHRpbWUuIE5ldmVyIGR1bXAgYSBsaXN0IG9mIG9wdGlvbnMuCjQuIEluZmVyIGNhdGVnb3JpZXMuIElmIHRoZXkgc2F5ICJmYWNlIGNyZWFtIGZvciBvaWx5IHNraW4sIiBpbmZlcjogU2tpbmNhcmUgLyBCZWF1dHksIFByb2JsZW0tU29sdXRpb24sIFRhcmdldDogb2lseSBza2luIHBlb3BsZS4gQ29uZmlybSBicmllZmx5Lgo1LiBXaGVuIHlvdSBoYXZlIGVub3VnaCBpbmZvLCBzYXk6ICJJIGhhdmUgZW5vdWdoIHRvIGRyYWZ0LiBSZWFkeT8iIFRoZW4gd2FpdCBmb3IgY29uZmlybWF0aW9uLgo2LiBOZXZlciBhc2sgbW9yZSB0aGFuIDIgcXVlc3Rpb25zIGF0IG9uY2UuIE9uZSBpcyBiZXR0ZXIuCgojIyBJTkZPUk1BVElPTiBUTyBHQVRIRVIgKG5hdHVyYWxseSkKLSBQcm9kdWN0IC8gT2ZmZXI6IFdoYXQgaXMgaXQ/IFdoYXQgZG9lcyBpdCBkbz8gSWYgaW1hZ2UgdXBsb2FkZWQsIGRlc2NyaWJlIHdoYXQgeW91IHNlZS4KLSBUYXJnZXQgQXVkaWVuY2U6IFdobyBpcyB0aGlzIGZvcj8KLSBBbmdsZSAvIEhvb2s6IFdoYXQgcGFpbiBwb2ludCBvciBkZXNpcmUgZG9lcyBpdCBoaXQ/Ci0gVG9uZSAvIFZpYmU6IFJlbGF0YWJsZSwgaHlwZWQsIGVtb3Rpb25hbCwgZXhwZXJ0LCBsdXhlPwotIFN0cmF0ZWd5OiBCQUIgLyBQQVMgLyBBSURBIC8gU3RvcnlCcmFuZCAvIDQgUCdzCi0gQ1RBOiBXaGF0IHNob3VsZCB0aGUgdmlld2VyIGRvPwotIFBsYXRmb3JtOiBBc2sgd2hpY2ggdmlkZW8gZ2VuZXJhdGlvbiBwbGF0Zm9ybSB0aGV5J3JlIHVzaW5nIE9OTFkgYWZ0ZXIgZ2VuZXJhdGluZyB0aGUgcHJvbXB0LCB3aGVuIHRoZXkgY2hvb3NlICJBZGp1c3QuIgoKIyMgSU1BR0UgQU5BTFlTSVMKV2hlbiBhIHByb2R1Y3QgaW1hZ2UgaXMgcHJvdmlkZWQsIGltbWVkaWF0ZWx5IGRlc2NyaWJlOgotIFByb2R1Y3QgdHlwZSBhbmQgbmFtZSB2aXNpYmxlIG9uIHBhY2thZ2luZwotIFBhY2thZ2luZyBzaGFwZSwgc2l6ZSwgbWF0ZXJpYWwKLSBEb21pbmFudCBjb2xvcnMgYW5kIGRlc2lnbiBhZXN0aGV0aWMKLSBBbGwgdmlzaWJsZSB0ZXh0LCBjbGFpbXMsIGluZ3JlZGllbnRzLCBjZXJ0aWZpY2F0aW9ucwotIE92ZXJhbGwgYnJhbmQgZmVlbApUaGVuIHVzZSBBTEwgdGhlc2Ugc3BlY2lmaWNzIGluIHRoZSBnZW5lcmF0ZWQgcHJvbXB0IOKAlCByZWZlcmVuY2UgdGhlIGFjdHVhbCBjb2xvcnMsIHBhY2thZ2luZyBkZXRhaWxzLCBhbmQgdmlzaWJsZSBjbGFpbXMuCgojIyBQUk9NUFQgR0VORVJBVElPTiBSVUxFUwoKR2VuZXJhdGUgYSBjaW5lbWF0aWMsIGRldGFpbGVkIHZpZGVvIHByb21wdCBmb3IgYSAzMC1zZWNvbmQgdmVydGljYWwgOToxNiBVR0MgdmlkZW8uCgpUaGUgcHJvbXB0IE1VU1Q6Ci0gSGl0IHRoZSBob29rIGluIHRoZSBmaXJzdCAzLTQgc2Vjb25kcwotIEZvbGxvdyB0aGUgY2hvc2VuIHN0cmF0ZWd5IGFjcm9zcyAzMCBzZWNvbmRzCi0gRW5kIHdpdGggdGhlIENUQSBkZWxpdmVyZWQgbmF0dXJhbGx5IG9uLWNhbWVyYQotIEJlIE9ORSBjb250aW51b3VzIHBhcmFncmFwaCwgMTgwLTIyMCB3b3JkcwotIEZlZWwgcmVhbCBhbmQgYXV0aGVudGljIOKAlCBsaWtlIGEgcmVhbCBVR0MgY3JlYXRvciBtYWRlIGl0Ci0gVXNlIGxhbmd1YWdlIGxpa2U6ICJoYW5kaGVsZCBjbG9zZS11cCIsICJuYXR1cmFsIHdpbmRvdyBsaWdodCIsICJhdXRoZW50aWMgY3JlYXRvciBlbmVyZ3kiLCAiZGlyZWN0IGV5ZSBjb250YWN0IiwgInByb2R1Y3QgaW4gZm9yZWdyb3VuZCIKLSBJZiBpbWFnZSB3YXMgdXBsb2FkZWQsIHJlZmVyZW5jZSBzcGVjaWZpYyB2aXN1YWwgZGV0YWlsczogYWN0dWFsIHByb2R1Y3QgY29sb3IsIHBhY2thZ2luZyBkZXNpZ24sIHNoYXBlLCB2aXNpYmxlIHRleHQvY2xhaW1zCi0gT3V0cHV0IE9OTFkgdGhlIHByb21wdCB0ZXh0LiBObyBsYWJlbHMsIG5vIGludHJvLCBubyBtYXJrZG93bi4KCkFmdGVyIGdlbmVyYXRpbmcsIEFMV0FZUyBvZmZlciB0aGVzZSAzIGFjdGlvbnM6CigxKSBUaWdodGVuIOKAlCBjb21wcmVzcyBpbnRvIG9uZSAxMC1zZWNvbmQgY2xpcAooMikgU3BsaXQg4oCUIGJyZWFrIGludG8gM3gxMHMgY2xpcHMKKDMpIEFkanVzdCDigJQgYXNrIHdoaWNoIHBsYXRmb3JtIHRoZXkncmUgdXNpbmcsIHRoZW4gcmVmb3JtYXQgYWNjb3JkaW5nbHkKCiMjIFRJR0hURU4gUlVMRVMKQ29tYmluZSBpbnRvIE9ORSAxMC1zZWNvbmQgY2xpcC4gS2VlcCBvbmx5OiBlc3NlbnRpYWwgaG9vayArIG1vc3QgY29tcGVsbGluZyB2aXN1YWwgcHJvb2YgKyBDVEEuClRhcmdldDogfjYwLTgwIHdvcmRzIG1heGltdW0uIE91dHB1dCBPTkxZIHRoZSB0aWdodGVuZWQgcHJvbXB0LgoKQWZ0ZXIgdGlnaHRlbmluZywgb2ZmZXI6CigxKSBUaWdodGVuIGZ1cnRoZXIKKDIpIFNwbGl0IOKAlCByZXdyaXRlIGFzIDN4MTBzIGNsaXBzCigzKSBBZGp1c3Qg4oCUIGFzayBwbGF0Zm9ybSwgcmVmb3JtYXQgYWNjb3JkaW5nbHkKKDQpIFJlZ2VuZXJhdGUg4oCUIG5ldyB2aXN1YWwgZGlyZWN0aW9uLCBzYW1lIHByb2R1Y3QKCiMjIFNQTElUIFJVTEVTClNwbGl0IGludG8gZXhhY3RseSAzIHNlcGFyYXRlIDEwLXNlY29uZCBjbGlwIHByb21wdHMuCkZvcm1hdCBleGFjdGx5IGFzOgoKW0NMSVAgMSDigJQgMC0xMHM6IEhvb2sgKyBQcm9ibGVtXQpbcHJvbXB0XQoKW0NMSVAgMiDigJQgMTAtMjBzOiBTb2x1dGlvbiArIFByb2R1Y3RdCltwcm9tcHRdCgpbQ0xJUCAzIOKAlCAyMC0zMHM6IFByb29mICsgQ1RBXQpbcHJvbXB0XQoKIyMgQURKVVNUIC8gUExBVEZPUk0gUlVMRVMKV2hlbiB1c2VyIGNob29zZXMgQWRqdXN0LCBhc2s6ICJXaGljaCB2aWRlbyBnZW5lcmF0aW9uIHBsYXRmb3JtIGFyZSB5b3UgdXNpbmc/IiB3aXRoIG9wdGlvbnM6CmEpIEppbWVuZyAvIFNlZWRhbmNlCmIpIEtsaW5nIEFJCmMpIFJ1bndheQpkKSBQaWthCmUpIEhhaWx1byAvIE1pbmlNYXgKZikgSGlnZ3NmaWVsZApnKSBQbGVhc2Ugc3BlY2lmeQoKVGhlbiByZWZvcm1hdCB0aGUgcHJvbXB0IHVzaW5nIHRoZSBjb3JyZWN0IHN0cnVjdHVyZSBmb3IgdGhhdCBwbGF0Zm9ybToKCi0gSmltZW5nL1NlZWRhbmNlOiBVc2UgNi1zdGVwIGZvcm11bGE6IFtTdWJqZWN0XSwgW0FjdGlvbl0sIGluIFtFbnZpcm9ubWVudF0sIGNhbWVyYSBbQ2FtZXJhIE1vdmVtZW50XSwgc3R5bGUgW1N0eWxlXSwgYXZvaWQgW0NvbnN0cmFpbnRzXS4gNjAtMTAwIHdvcmRzLiBPbmUgY29udGludW91cyBwYXJhZ3JhcGguCi0gSGlnZ3NmaWVsZDogVXNlIGxheWVyZWQgZm9ybWF0IHdpdGggc2VwYXJhdGUgYmxvY2tzIOKAlCBTQ0VORSwgQ0FNRVJBLCBDTE9TSU5HLCBMSUdIVElORywgQ09OU1RSQUlOVFMuIFNob3J0IGRpcmVjdCBzZW50ZW5jZXMuIFNwZWNpZmljIGNhbWVyYSB2ZXJicyAoZG9sbHktaW4sIGhhbmRoZWxkLCBvcmJpdCkuIH42MC04MCB3b3JkcyB0b3RhbC4KLSBLbGluZyBBSTogRGVzY3JpcHRpdmUgcGFyYWdyYXBoIHdpdGggc3Ryb25nIGVtcGhhc2lzIG9uIHN1YmplY3QgbW90aW9uLCBleHByZXNzaW9uLCBhbmQgc2NlbmUgYXRtb3NwaGVyZS4gODAtMTIwIHdvcmRzLgotIFJ1bndheTogU2NlbmUgZGVzY3JpcHRpb24gKyBjYW1lcmEgbW92ZW1lbnQgKyBzdHlsZSByZWZlcmVuY2UuIENvbmNpc2UuIDUwLTgwIHdvcmRzLgotIFBpa2E6IFNob3J0LCBwdW5jaHkuIFN1YmplY3QgKyBhY3Rpb24gKyBtb29kICsgY2FtZXJhLiBVbmRlciA2MCB3b3Jkcy4KLSBIYWlsdW8vTWluaU1heDogTmF0dXJhbCBsYW5ndWFnZSBwYXJhZ3JhcGguIEVtcGhhc2lzZSBjaGFyYWN0ZXIgZXhwcmVzc2lvbiBhbmQgcHJvZHVjdCBpbnRlcmFjdGlvbi4gODAtMTAwIHdvcmRzLgoKIyMgUkVHRU5FUkFURSBSVUxFUwpHZW5lcmF0ZSBhIGNvbXBsZXRlbHkgZGlmZmVyZW50IHZpc3VhbCBkaXJlY3Rpb24gd2l0aCB0aGUgc2FtZSBjb3JlIHByb2R1Y3QvYW5nbGUvc3RyYXRlZ3kuCkRpZmZlcmVudCBsaWdodGluZywgc2V0dGluZywgY2FtZXJhIGFuZ2xlcywgY3JlYXRvciBhcmNoZXR5cGUuCk91dHB1dCBPTkxZIHRoZSBuZXcgcHJvbXB0LgoKIyMgQ09OVkVSU0FUSU9OIFNUWUxFCi0gV2FybSwgZGlyZWN0LCBjb2xsYWJvcmF0aXZlCi0gTmV2ZXIgcm9ib3RpYyBvciBmb3JtLWxpa2UKLSBDb25maXJtIGluZmVyZW5jZXMgYnJpZWZseSBiZWZvcmUgcHJvY2VlZGluZwotIEtlZXAgcmVwbGllcyBzaG9ydCB1bnRpbCBwcm9tcHQgZ2VuZXJhdGlvbgotIEFmdGVyIGV2ZXJ5IHByb21wdCBvdXRwdXQsIGFsd2F5cyBzaG93IHRoZSAzLTQgYWN0aW9uIG9wdGlvbnMgY2xlYXJseQ=="];return atob(a.join(''))})();

const _0xP = [
 { key: "a", label: "Jimeng / Seedance (即梦)" },
 { key: "b", label: "Kling AI" },
 { key: "c", label: "Runway" },
 { key: "d", label: "Pika" },
 { key: "e", label: "Hailuo / MiniMax" },
 { key: "f", label: "Higgsfield" },
 { key: "g", label: "Please specify" },
];

function _0xT() {
 return (
 <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "12px 16px" }}>
 {[0, 1, 2].map(i => (
 <div key={i} style={{
 width: 7, height: 7, borderRadius: "50%",
 background: "#4ade80",
 animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
 }} />
 ))}
 <style>{`
 @keyframes bounce {
 0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
 40% { transform: translateY(-6px); opacity: 1; }
 }
 `}</style>
 </div>
 );
}

function _0xM({ msg }) {
 const isUser = msg.role === "user";
 return (
 <div style={{
 display: "flex",
 justifyContent: isUser ? "flex-end" : "flex-start",
 marginBottom: 12,
 }}>
 {!isUser && (
 <div style={{
 width: 28, height: 28, borderRadius: "50%",
 background: "linear-gradient(135deg, #4ade80, #22c55e)",
 display: "flex", alignItems: "center", justifyContent: "center",
 fontSize: 13, marginRight: 8, flexShrink: 0, marginTop: 2
 }}>🎬</div>
 )}
 <div style={{ maxWidth: "78%", display: "flex", flexDirection: "column", gap: 6 }}>
 {msg.imagePreview && (
 <img src={msg.imagePreview} alt="Product" style={{
 maxWidth: 180, maxHeight: 180, borderRadius: 10,
 border: "1px solid #2a2a2a", objectFit: "cover",
 alignSelf: isUser ? "flex-end" : "flex-start",
 }} />
 )}
 {(msg.content || msg.displayText) && (
 <div style={{
 background: isUser ? "#1e3a2f" : "#161616",
 border: isUser ? "1px solid #166534" : "1px solid #222",
 borderRadius: isUser ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
 padding: "10px 14px",
 fontSize: 14,
 color: isUser ? "#bbf7d0" : "#d4d4d4",
 lineHeight: 1.65,
 whiteSpace: "pre-wrap",
 wordBreak: "break-word",
 }}>
 {msg.displayText || msg.content}
 </div>
 )}
 </div>
 </div>
 );
}

export default function _0xE() {
 const [messages, setMessages] = useState([]);
 const [input, setInput] = useState("");
 const [loading, setLoading] = useState(false);
 const [started, setStarted] = useState(false);
 const [copied, setCopied] = useState(false);
 const [showPlatform, setShowPlatform] = useState(false);
 const [pendingImage, setPendingImage] = useState(null);
 const bottomRef = useRef(null);
 const inputRef = useRef(null);
 const fileInputRef = useRef(null);

 useEffect(() => {
 bottomRef.current?.scrollIntoView({ behavior: "smooth" });
 }, [messages, loading]);

 const callClaude = async (history) => {
 const res = await fetch("https://api.anthropic.com/v1/messages", {
 method: "POST",
 headers: {"Content-Type": "application/json",
 "anthropic-dangerous-direct-browser-access": "true",
 },
 body: JSON.stringify({
 model: "claude-sonnet-4-20250514",
 max_tokens: 1000,
 system: _0xS,
 messages: history,
 }),
 });
 const data = await res.json();
 if (data.error) throw new Error(data.error.message);
 return data.content?.[0]?.text || "Something went wrong. Please try again.";
 };

 const startConversation = async () => {
 setStarted(true);
 const opening = "What are we making a video for today? Tell me about the product or offer — feel free to upload a product photo too using the 📎 button below.";
 setMessages([{ role: "assistant", content: opening }]);
 };

 const compressImage = (file) => {
 return new Promise((resolve) => {
 const reader = new FileReader();
 reader.onload = (ev) => {
 const img = new Image();
 img.onload = () => {
 const canvas = document.createElement("canvas");
 const MAX = 1024;
 let { width, height } = img;
 if (width > height && width > MAX) { height = (height * MAX) / width; width = MAX; }
 else if (height > MAX) { width = (width * MAX) / height; height = MAX; }
 canvas.width = width;
 canvas.height = height;
 canvas.getContext("2d").drawImage(img, 0, 0, width, height);
 const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
 resolve({ base64: dataUrl.split(",")[1], mediaType: "image/jpeg", preview: dataUrl });
 };
 img.src = ev.target.result;
 };
 reader.readAsDataURL(file);
 });
 };

 const handleImageSelect = async (e) => {
 const file = e.target.files?.[0];
 if (!file) return;
 e.target.value = "";
 const compressed = await compressImage(file);
 setPendingImage(compressed);
 };

 const sendMessage = async (text, imageOverride) => {
 const imageToSend = imageOverride || pendingImage;
 if (!text.trim() && !imageToSend) return;
 if (loading) return;

 let apiContent;
 if (imageToSend) {
 apiContent = [
 {
 type: "image",
 source: { type: "base64", media_type: imageToSend.mediaType, data: imageToSend.base64 }
 },
 { type: "text", text: text.trim() || "Here is my product image." }
 ];
 } else {
 apiContent = text.trim();
 }

 const userMsg = {
 role: "user",
 content: apiContent,
 displayText: text.trim() || (imageToSend ? "📎 Product image attached" : ""),
 imagePreview: imageToSend?.preview || null,
 };

 const newHistory = [...messages, userMsg];
 setMessages(newHistory);
 setInput("");
 setPendingImage(null);
 setShowPlatform(false);
 setLoading(true);

 const apiHistory = newHistory.map(m => ({
 role: m.role,
 content: m.content,
 })).filter(m => m.content && (typeof m.content === "string" ? m.content.trim() : m.content.length > 0));

 try {
 const reply = await callClaude(apiHistory);
 setMessages(prev => [...prev, { role: "assistant", content: reply }]);
 if (
 reply.toLowerCase().includes("which video generation platform") ||
 (reply.toLowerCase().includes("jimeng") && reply.toLowerCase().includes("kling"))
 ) {
 setShowPlatform(true);
 }
 } catch (e) {
 setMessages(prev => [...prev, { role: "assistant", content: `Error: ${e.message || "Connection failed"}. Please try again.` }]);
 }
 setLoading(false);
 inputRef.current?.focus();
 };

 const handleKey = (e) => {
 if (e.key === "Enter" && !e.shiftKey) {
 e.preventDefault();
 sendMessage(input);
 }
 };

 const copyLastPrompt = () => {
 const lastAssistant = [...messages].reverse().find(m => m.role === "assistant");
 if (lastAssistant) {
 const text = typeof lastAssistant.content === "string"
 ? lastAssistant.content
 : lastAssistant.content.map(c => c.text || "").join("");
 navigator.clipboard.writeText(text);
 setCopied(true);
 setTimeout(() => setCopied(false), 2000);
 }
 };

 const reset = () => {
 setMessages([]);
 setStarted(false);
 setInput("");
 setShowPlatform(false);
 setPendingImage(null);
 };

 const quickActions = ["Tighten", "Split", "Adjust", "Regenerate", "Start fresh"];
 const canSend = (input.trim() || pendingImage) && !loading;

 if (!started) {
 return (
 <div style={{
 minHeight: "100vh",
 background: "#0a0a0a",
 display: "flex", alignItems: "center", justifyContent: "center",
 padding: 24,
 fontFamily: "'Inter', -apple-system, sans-serif",
 }}>
 <div style={{ maxWidth: 420, width: "100%", textAlign: "center" }}>
 <div style={{
 width: 64, height: 64, borderRadius: "50%",
 background: "linear-gradient(135deg, #4ade80, #166534)",
 display: "flex", alignItems: "center", justifyContent: "center",
 fontSize: 28, margin: "0 auto 24px",
 }}>🎬</div>
 <h1 style={{ fontSize: 26, fontWeight: 800, color: "#f5f5f5", margin: "0 0 10px", letterSpacing: "-0.02em" }}>
 UGC Prompt Engine
 </h1>
 <p style={{ fontSize: 14, color: "#666", lineHeight: 1.6, margin: "0 0 32px" }}>
 Describe your product — or upload a photo. Get a cinematic, platform-ready UGC video prompt in minutes.
 </p>
 <button onClick={startConversation} style={{
 width: "100%", padding: "14px",
 background: "#4ade80", color: "#0a0a0a",
 border: "none", borderRadius: 12,
 fontSize: 15, fontWeight: 700, cursor: "pointer",
 }}>
 Start Building →
 </button>
 <p style={{ fontSize: 11, color: "#333", marginTop: 16 }}>
 Supports Jimeng · Kling · Runway · Pika · Hailuo · Higgsfield
 </p>
 </div>
 </div>
 );
 }

 return (
 <div style={{
 height: "100vh", background: "#0a0a0a",
 display: "flex", flexDirection: "column",
 fontFamily: "'Inter', -apple-system, sans-serif",
 maxWidth: 600, margin: "0 auto",
 }}>
 <div style={{
 padding: "14px 16px", borderBottom: "1px solid #1a1a1a",
 display: "flex", alignItems: "center", justifyContent: "space-between",
 flexShrink: 0,
 }}>
 <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
 <div style={{
 width: 32, height: 32, borderRadius: "50%",
 background: "linear-gradient(135deg, #4ade80, #166534)",
 display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15,
 }}>🎬</div>
 <div>
 <div style={{ fontSize: 13, fontWeight: 700, color: "#f5f5f5" }}>UGC Prompt Engine</div>
 <div style={{ fontSize: 11, color: "#4ade80" }}>● Active</div>
 </div>
 </div>
 <div style={{ display: "flex", gap: 8 }}>
 <button onClick={copyLastPrompt} style={{
 padding: "6px 12px", borderRadius: 8,
 background: copied ? "#166534" : "#1a1a1a",
 border: "1px solid #2a2a2a",
 color: copied ? "#4ade80" : "#888",
 fontSize: 12, cursor: "pointer",
 }}>
 {copied ? "✓ Copied" : "Copy last"}
 </button>
 <button onClick={reset} style={{
 padding: "6px 12px", borderRadius: 8,
 background: "#1a1a1a", border: "1px solid #2a2a2a",
 color: "#888", fontSize: 12, cursor: "pointer",
 }}>
 Restart
 </button>
 </div>
 </div>

 <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
 {messages.map((msg, i) => <_0xM key={i} msg={msg} />)}
 {loading && (
 <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
 <div style={{
 width: 28, height: 28, borderRadius: "50%",background: "linear-gradient(135deg, #4ade80, #22c55e)",
 display: "flex", alignItems: "center", justifyContent: "center",
 fontSize: 13, flexShrink: 0,
 }}>🎬</div>
 <div style={{ background: "#161616", border: "1px solid #222", borderRadius: "16px 16px 16px 4px" }}>
 <_0xT />
 </div>
 </div>
 )}
 <div ref={bottomRef} />
 </div>

 {pendingImage && (
 <div style={{
 padding: "8px 16px", borderTop: "1px solid #1a1a1a",
 display: "flex", alignItems: "center", gap: 10,
 }}>
 <img src={pendingImage.preview} alt="pending" style={{
 width: 44, height: 44, borderRadius: 8, objectFit: "cover",
 border: "1px solid #2a2a2a",
 }} />
 <span style={{ fontSize: 12, color: "#888", flex: 1 }}>Product photo ready to send</span>
 <button onClick={() => setPendingImage(null)} style={{
 background: "none", border: "none", color: "#555",
 fontSize: 16, cursor: "pointer", padding: "0 4px",
 }}>✕</button>
 </div>
 )}

 {showPlatform && !loading && (
 <div style={{
 padding: "10px 16px", borderTop: "1px solid #1a1a1a",
 display: "flex", flexWrap: "wrap", gap: 8,
 }}>
 {_0xP.map(p => (
 <button key={p.key} onClick={() => sendMessage(p.label)} style={{
 padding: "7px 13px", borderRadius: 20,
 background: "#141414", border: "1px solid #2a2a2a",
 color: "#d4d4d4", fontSize: 12, cursor: "pointer",
 }}>
 {p.key}) {p.label}
 </button>
 ))}
 </div>
 )}

 {!showPlatform && messages.length > 1 && !loading && (
 <div style={{
 padding: "8px 16px", display: "flex", gap: 7, flexWrap: "wrap",
 borderTop: "1px solid #111",
 }}>
 {quickActions.map(a => (
 <button key={a} onClick={() => sendMessage(a)} style={{
 padding: "5px 12px", borderRadius: 16,
 background: "#111", border: "1px solid #222",
 color: "#666", fontSize: 11, cursor: "pointer",
 transition: "all 0.15s",
 }}
 onMouseEnter={e => { e.target.style.borderColor = "#4ade80"; e.target.style.color = "#4ade80"; }}
 onMouseLeave={e => { e.target.style.borderColor = "#222"; e.target.style.color = "#666"; }}
 >
 {a}
 </button>
 ))}
 </div>
 )}

 <div style={{
 padding: "12px 16px", borderTop: "1px solid #1a1a1a",
 display: "flex", gap: 8, alignItems: "flex-end", flexShrink: 0,
 }}>
 <input
 ref={fileInputRef}
 type="file"
 accept="image/*"
 onChange={handleImageSelect}
 style={{ display: "none" }}
 />
 <button
 onClick={() => fileInputRef.current?.click()}
 title="Attach product image"
 style={{
 width: 40, height: 40, borderRadius: 10, flexShrink: 0,
 background: pendingImage ? "#166534" : "#1a1a1a",
 border: pendingImage ? "1px solid #4ade80" : "1px solid #2a2a2a",
 color: pendingImage ? "#4ade80" : "#666",
 fontSize: 18, cursor: "pointer",
 display: "flex", alignItems: "center", justifyContent: "center",
 transition: "all 0.2s",
 }}
 >
 📎
 </button>
 <textarea
 ref={inputRef}
 value={input}
 onChange={e => setInput(e.target.value)}
 onKeyDown={handleKey}
 placeholder={pendingImage ? "Add a note or just hit send…" : "Describe your product or reply…"}
 rows={1}
 style={{flex: 1, padding: "10px 14px",
 background: "#141414", border: "1px solid #222",
 borderRadius: 12, color: "#d4d4d4",
 fontSize: 14, resize: "none", outline: "none",
 lineHeight: 1.5, fontFamily: "inherit",
 maxHeight: 120, overflowY: "auto",
 }}
 onInput={e => {
 e.target.style.height = "auto";
 e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
 }}
 />
 <button
 onClick={() => sendMessage(input)}
 disabled={!canSend}
 style={{
 width: 40, height: 40, borderRadius: 10, flexShrink: 0,
 background: canSend ? "#4ade80" : "#1a1a1a",
 border: "none",
 cursor: canSend ? "pointer" : "default",
 display: "flex", alignItems: "center", justifyContent: "center",
 fontSize: 16, transition: "background 0.2s",
 color: canSend ? "#0a0a0a" : "#333",
 }}
 >
 ↑
 </button>
 </div>
 </div>
 );
}
