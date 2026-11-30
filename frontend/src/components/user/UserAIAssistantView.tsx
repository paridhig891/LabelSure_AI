import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User as UserIcon, 
  HelpCircle, 
  BookOpen, 
  ShieldAlert, 
  Scale, 
  RefreshCw,
  Lightbulb
} from 'lucide-react';
import { UserFoodProduct } from '../../types';
import { commonFoodAdditivesDict, sampleFoodKnowledgeBase } from '../../data/userFoodData';
import { PageHeader } from '../common/PageHeader';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citations?: string[];
}

interface UserAIAssistantViewProps {
  currentProduct: UserFoodProduct;
  onNavigate: (view: string) => void;
}

export const UserAIAssistantView: React.FC<UserAIAssistantViewProps> = ({
  currentProduct,
  onNavigate
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'MSG-001',
      sender: 'assistant',
      text: `Hello! I am your **LabelSure AI Food & Packaging Assistant**. I can help you understand food ingredients, Legal Metrology rules, nutritional health concerns, and whether **${currentProduct.name}** fits your dietary goals. How can I help you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Quick prompt suggestions
  const quickPrompts = [
    `Is ${currentProduct.name} safe for diabetics?`,
    'What does INS 322 (Soy Lecithin) do in this product?',
    'Why is Palm Oil high in saturated fat?',
    'What is the maximum allowed daily sodium by WHO?',
    'What are the mandatory Legal Metrology label declarations?'
  ];

  // AI Response generator with domain knowledge
  const generateResponse = (query: string): string => {
    const q = query.toLowerCase();

    // Diabetics / sugar query
    if (q.includes('diabetic') || q.includes('diabetes') || q.includes('sugar')) {
      if (currentProduct.nutrition.totalSugar > 10) {
        return `⚠️ **High Sugar Advisory for Diabetics:**\n\n**${currentProduct.name}** contains **${currentProduct.nutrition.totalSugar}g total sugar (${currentProduct.nutrition.addedSugar}g added sugar)** per serving, which translates to over **37% sugar content by mass**.\n\n- **Impact:** It contains rapidly absorbable simple sugars (sucrose and invert sugar syrup) that cause a rapid spike in blood glucose levels.\n- **Recommendation:** Diabetics or those with insulin resistance should avoid this product or limit consumption to a single bite with high-fiber meals, or switch to whole-grain alternatives like oats biscuits with zero added sugar.`;
      } else {
        return `✅ **Low Sugar Profile:**\n\n**${currentProduct.name}** contains **${currentProduct.nutrition.totalSugar}g sugar**, which is within low glycemic thresholds. Moderate consumption should not cause rapid glucose spikes.`;
      }
    }

    // INS 322 or Soy Lecithin query
    if (q.includes('322') || q.includes('lecithin')) {
      return `🔬 **INS 322 (Soy / Sunflower Lecithin):**\n\n- **Category:** Natural Emulsifier\n- **Function in this product:** Lecithin prevents the cocoa butter and vegetable fat from separating from water and milk solids. It gives chocolate coatings their velvety, smooth texture.\n- **Safety:** Rated **Completely Safe** (GRAS) by WHO and FSSAI. It is a natural phospholipid present in every cell membrane of the human body and acts as a beneficial source of dietary choline. Individuals with severe diagnosed soy allergies should check whether sunflower lecithin was used.`;
    }

    // Palm Oil query
    if (q.includes('palm') || q.includes('saturated fat') || q.includes('fat')) {
      return `🛢️ **Refined Palm Oil in Packaged Foods:**\n\n- **Why manufacturers use it:** Palm oil has very high chemical stability and a high smoke point, meaning it does not turn rancid easily on store shelves and is inexpensive.\n- **Health Impact:** Palm oil is approximately **50% saturated fatty acids** (primarily palmitic acid). Regular high consumption of saturated fats elevates LDL ("bad") cholesterol and contributes to arterial plaque build-up. WHO recommends keeping saturated fat intake below 10% of total daily calories (under 20g per day).`;
    }

    // Sodium / Salt query
    if (q.includes('sodium') || q.includes('salt') || q.includes('hypertension') || q.includes('blood pressure')) {
      return `🧂 **Sodium & Blood Pressure Guidance:**\n\n- **WHO Recommendation:** The World Health Organization recommends a maximum sodium intake of **2,000 mg/day** (equivalent to 5g or 1 teaspoon of table salt).\n- **Product Check:** **${currentProduct.name}** contains **${currentProduct.nutrition.sodium}mg sodium** per serving.\n- **Guidance:** Diets exceeding 2,000mg sodium daily draw excess water into the bloodstream, elevating arterial pressure and raising the risk of hypertension and stroke.`;
    }

    // Legal Metrology / Rules query
    if (q.includes('metrology') || q.includes('rule') || q.includes('mandatory') || q.includes('label')) {
      return `⚖️ **Mandatory Legal Metrology Declarations (PCR, 2011):**\n\nUnder **Rule 6 of the Legal Metrology (Packaged Commodities) Rules, 2011**, every retail packaged food commodity sold in India must display:\n1. Name and address of Manufacturer / Packer / Importer\n2. Generic or common name of the commodity\n3. Net quantity in standard metric units (kg, g, L, ml)\n4. Month and year of manufacture or pre-packing\n5. Maximum Retail Price (MRP) inclusive of all taxes\n6. Consumer grievance contact details (Name, Address, Phone, Email)\n7. Minimum font height based on package surface area (Schedule II)\n8. Country of origin (for imported goods)\n9. Veg / Non-Veg emblem (green / brown dot).`;
    }

    // General fallback
    return `💡 **Food & Packaging Intelligence:**\n\nRegarding your question about **"${query}"**:\n\nPackaged food labels provide crucial statutory and nutritional information:\n- **Ingredients List:** Arranged in descending order of weight. The first 3 ingredients represent the bulk of the product.\n- **Nutritional Table:** Always evaluate the serving size versus the entire packet weight. Often, small packages contain 2 to 3 servings!\n- **Additives:** E-numbers and INS codes are internationally standardized codes for food additives authorized by regulatory authorities.\n\nFeel free to ask me to analyze specific ingredients, allergens, or calorie calculations!`;
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMessage: Message = {
      id: `USER-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const responseText = generateResponse(text);
      const assistantMessage: Message = {
        id: `AI-${Date.now()}`,
        sender: 'assistant',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <PageHeader
        category="Interactive Food Intelligence"
        title="AI Food &amp; Packaging Assistant"
        subtitle="Ask questions about complex food ingredients, nutritional facts, health risks, FSSAI regulations, and statutory Legal Metrology label requirements."
      />

      {/* Main Chat Box */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200 overflow-hidden flex flex-col h-[600px]">
        
        {/* Top Chat Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="h-9 w-9 rounded-lg bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-purple-300">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white flex items-center space-x-1.5">
                <span>LabelSure AI Food Assistant</span>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </h3>
              <p className="text-[10px] text-slate-400">
                Context: {currentProduct.name} ({currentProduct.claimedNetWeight})
              </p>
            </div>
          </div>

          <button
            onClick={() => setMessages([messages[0]])}
            className="text-[11px] text-slate-400 hover:text-white flex items-center space-x-1 transition cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Reset Chat</span>
          </button>
        </div>

        {/* Message History List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/60">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${
                msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                msg.sender === 'user'
                  ? 'bg-slate-900 text-white'
                  : 'bg-purple-600 text-white shadow-xs'
              }`}>
                {msg.sender === 'user' ? <UserIcon className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>

              <div className={`max-w-xl rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-slate-900 text-white rounded-tr-xs shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-xs shadow-2xs'
              }`}>
                <div className="whitespace-pre-line">
                  {msg.text}
                </div>
                <span className={`text-[9px] block mt-1.5 ${
                  msg.sender === 'user' ? 'text-slate-400 text-right' : 'text-slate-400'
                }`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center space-x-2 text-xs text-slate-400 pl-11">
              <RefreshCw className="h-3.5 w-3.5 animate-spin text-purple-600" />
              <span>AI Assistant is analyzing packaging guidelines...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Pills */}
        <div className="p-3 bg-white border-t border-slate-100 overflow-x-auto flex space-x-2 scrollbar-none">
          <span className="text-[10px] uppercase font-bold text-slate-400 self-center shrink-0 flex items-center space-x-1 mr-1">
            <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
            <span>Ask:</span>
          </span>
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSendMessage(prompt)}
              className="text-[11px] bg-slate-100 hover:bg-purple-50 hover:text-purple-700 hover:border-purple-300 text-slate-700 px-3 py-1 rounded-full border border-slate-200 whitespace-nowrap transition cursor-pointer shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask about ingredients, nutrition, health impacts, or Legal Metrology rules..."
            className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-purple-500 transition"
          />
          <button
            type="button"
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim()}
            className="bg-purple-600 hover:bg-purple-500 disabled:bg-slate-300 text-white p-2.5 rounded-xl transition cursor-pointer shadow-xs shrink-0"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
