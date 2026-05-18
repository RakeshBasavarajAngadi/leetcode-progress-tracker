import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Sparkles, Send, Brain, Bot, User, Trash2, ArrowRight } from 'lucide-react';
import { useProblems } from '../../context/ProblemContext';
import { analyzeTopics, getRecommendations } from '../../utils/recommendations';
import Card, { CardContent, CardHeader } from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const AIStudyAssistant = () => {
  const { problems, stats } = useProblems();
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I am your AI Study Assistant. I've analyzed your LeetCode solved logs. Ask me to generate a personalized study plan, recommend target topics, or analyze your strengths!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  // Clean up timer on unmount to prevent state memory leaks
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  // Analyze live user profile data for AI tailoring
  const { mostPracticed, weakest, untouched } = useMemo(() => analyzeTopics(problems), [problems]);
  const recommendations = useMemo(() => getRecommendations(problems, 3), [problems]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateAIResponse = (query) => {
    setIsTyping(true);
    
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    // Simulate streaming network typing delay
    typingTimeoutRef.current = setTimeout(() => {
      let responseText = "";

      const normalized = query.toLowerCase();

      if (normalized.includes('profile') || normalized.includes('analyze') || normalized.includes('strength')) {
        responseText = `### 📊 Live Profile Code Analysis\n\nBased on your **${stats.total} solved problems**:\n\n` +
          `*   **Core Strength**: ${mostPracticed ? `**${mostPracticed.name}** (${mostPracticed.count} solved). You show excellent consistency in structural reasoning here.` : 'Not enough data yet. Add problems to lock your core strength.'}\n` +
          `*   **Focus Area (Weakest)**: ${weakest ? `**${weakest.name}** (${weakest.count} solved). Focus on practicing medium problems in this domain to improve speed.` : 'Keep practicing to isolate weak points.'}\n` +
          `*   **Next Growth Zone**: ${untouched && untouched.length > 0 ? `Master **${untouched[0]}** next. Exploring untrod categories expands your logical toolkit.` : 'All topics explored! Brilliant breadth.'}\n\n` +
          `### 💡 Productivity Insights\n` +
          `- You've solved **${stats.easy} Easy**, **${stats.medium} Medium**, and **${stats.hard} Hard** problems.\n` +
          `- Your current solve ratio points to a **${stats.medium >= stats.easy ? 'Balanced' : 'Foundational'}** mastery index. Keep aiming for a 1:2 ratio of Easy-to-Medium questions for optimum preparation.`;
      } 
      else if (normalized.includes('plan') || normalized.includes('30-day') || normalized.includes('study')) {
        responseText = `### 🎯 Custom 30-Day Master Study Plan\n\nHere is your custom preparation sprints roadmap based on your current stats:\n\n` +
          `*   **Days 1–10: Focus Strengthening**\n` +
          `    Practice **${weakest ? weakest.name : 'Arrays'}** daily. Complete 5 Medium problems focusing on time complexities.\n` +
          `*   **Days 11–20: Broadening Horizons**\n` +
          `    Dive into **${untouched && untouched.length > 0 ? untouched[0] : 'Dynamic Programming'}** (unexplored). Study classic patterns: BFS, DFS, or recursive memoization.\n` +
          `*   **Days 21–30: High-Intensity Sprints**\n` +
          `    Simulate mock coding assessments. Solve at least 3 random Medium questions under a strict 35-minute timer.\n\n` +
          `*Tip: Log every attempt in your dashboard to track metrics daily!*`;
      } 
      else if (normalized.includes('recommend') || normalized.includes('topic') || normalized.includes('next')) {
        if (recommendations.length > 0) {
          responseText = `### 🧠 Top Recommended Practice Questions\n\nI recommend targeting these questions next to optimize your preparation:\n\n` +
            recommendations.map((rec, i) => `**${i+1}. [${rec.name}](${rec.url})**\n` +
            `   - *Difficulty*: ${rec.difficulty}\n` +
            `   - *Topic*: ${rec.topic}\n` +
            `   - *Why*: ${rec.reason}`).join('\n\n') +
            `\n\n*Tip: Master these topics, then mark them complete on your main dashboard!*`;
        } else {
          responseText = `### 🧠 Recommendations\n\nAdd more solved problems to your dashboard so I can extract customized question suggestions for you!`;
        }
      } 
      else {
        responseText = `### 🤖 Study Assistant Response\n\nI hear you! I am customized to help you master algorithms. Try one of my fast-access prompts:\n\n` +
          `- **Analyze Profile**: Get structural strengths and focus areas.\n` +
          `- **Study Plan**: Generate custom 30-day target timelines.\n` +
          `- **Recommend Next**: Retrieve high-impact recommended questions.`;
      }

      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: responseText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSend = (textToSend = inputText) => {
    if (!textToSend.trim()) return;
    
    const userMsg = {
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    generateAIResponse(textToSend);
  };

  const handlePromptClick = (prompt) => {
    handleSend(prompt);
  };

  const clearChat = () => {
    setMessages([
      {
        sender: 'bot',
        text: "Chat cleared! Ask me anything about your LeetCode progress, or use one of my quick templates.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const presets = [
    { label: '📊 Analyze Profile', query: 'Analyze my coding profile' },
    { label: '🎯 Study Plan', query: 'Generate my next 30-day study plan' },
    { label: '🧠 Recommend Next', query: 'Recommend next topic and problems' }
  ];

  return (
    <Card hoverGlow className="h-[480px] flex flex-col justify-between overflow-hidden relative">
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-violet-500/10 rounded-full blur-2xl pointer-events-none"></div>
      
      <CardHeader divider className="flex justify-between items-center bg-slate-900/40 p-4 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-violet-500/20 rounded-xl">
            <Brain size={18} className="text-violet-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              AI Study Assistant
              <Badge variant="indigo" size="sm" className="!py-0.5 !px-1.5"><Sparkles size={8} /> AI</Badge>
            </h3>
            <p className="text-[10px] text-slate-500">Tailored real-time roadmap logs</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          icon={Trash2}
          onClick={clearChat}
          className="text-slate-500 hover:!text-rose-400 p-1.5"
          title="Clear Conversation"
        />
      </CardHeader>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-950/20">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-white/5 ${
              msg.sender === 'bot' 
                ? 'bg-violet-500/10 text-violet-400' 
                : 'bg-slate-800 text-slate-200'
            }`}>
              {msg.sender === 'bot' ? <Bot size={16} /> : <User size={16} />}
            </div>
            <div className="space-y-1">
              <div className={`p-3 rounded-2xl text-xs leading-relaxed border ${
                msg.sender === 'bot'
                  ? 'bg-slate-900/60 text-slate-300 border-white/5'
                  : 'bg-indigo-500/10 text-slate-100 border-indigo-500/20'
              }`}>
                {/* Minimal markdown-style renderer inside widget */}
                {msg.text.split('\n').map((line, lIdx) => {
                  if (line.startsWith('### ')) {
                    return <h4 key={lIdx} className="font-extrabold text-white mt-3 mb-1.5 text-[11px] uppercase tracking-wider">{line.replace('### ', '')}</h4>;
                  }
                  if (line.startsWith('*   ') || line.startsWith('- ')) {
                    return <div key={lIdx} className="flex items-start gap-1.5 my-1 pl-1">
                      <span className="text-violet-400 mt-0.5">•</span>
                      <span>{line.substring(4)}</span>
                    </div>;
                  }
                  return <p key={lIdx} className={line === "" ? "h-2" : "my-0.5"}>{line}</p>;
                })}
              </div>
              <p className={`text-[8px] text-slate-600 ${msg.sender === 'user' ? 'text-right' : ''}`}>{msg.timestamp}</p>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex gap-3 max-w-[80%]">
            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-violet-500/10 text-violet-400 border border-white/5 shrink-0">
              <Bot size={16} />
            </div>
            <div className="bg-slate-900/60 border border-white/5 p-3.5 rounded-2xl flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Footer and presets */}
      <div className="p-3 border-t border-white/5 bg-slate-900/30 shrink-0 space-y-3">
        {/* Presets Sprints */}
        <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar shrink-0">
          {presets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handlePromptClick(preset.query)}
              className="text-[10px] font-semibold whitespace-nowrap px-2.5 py-1.5 bg-slate-900/80 border border-slate-800 text-slate-400 rounded-xl hover:border-violet-500/30 hover:bg-violet-500/5 hover:text-violet-300 transition-all cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Input area */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Ask AI study assistant..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-slate-950/60 border border-slate-850 text-xs text-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-violet-500/40 transition-colors"
          />
          <Button
            onClick={() => handleSend()}
            disabled={!inputText.trim()}
            variant="primary"
            size="sm"
            icon={Send}
            className="!py-2.5 !px-3.5 bg-violet-600 hover:bg-violet-500"
          />
        </div>
      </div>
    </Card>
  );
};

export default AIStudyAssistant;
