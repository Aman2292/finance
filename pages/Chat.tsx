import React, { useState } from 'react';

const Chat: React.FC = () => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Preet', time: '10:30 AM', text: "Hello Rakesh, how can I help you with your application today?", type: 'received' },
    { id: 2, sender: 'Me', time: '10:31 AM', text: "Hi Preet, I have a question about the documents I need to upload.", type: 'sent' },
    { id: 3, sender: 'Preet', time: '10:32 AM', text: "Of course. Which specific document are you unsure about?", type: 'received' },
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if(!inputText.trim()) return;
    setMessages([...messages, {
      id: messages.length + 1,
      sender: 'Me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: inputText,
      type: 'sent'
    }]);
    setInputText('');
  };

  return (
    <div className="grid h-[calc(100vh-65px)] grid-cols-12 overflow-hidden">
      {/* Sidebar List */}
      <aside className="col-span-12 flex flex-col border-r border-gray-200 bg-[#f6f7f8] dark:border-gray-700 dark:bg-[#121920] md:col-span-4 lg:col-span-3">
        <div className="border-b border-gray-200 p-4 dark:border-gray-700">
          <h1 className="text-base font-bold leading-normal text-gray-900 dark:text-white">Conversations</h1>
          <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">Rakesh Sharma</p>
        </div>
        <div className="p-4">
          <div className="relative">
            <input className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 focus:border-primary focus:ring-2 focus:ring-primary dark:border-gray-600 dark:bg-gray-800" placeholder="Search conversations..." type="text"/>
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
          </div>
        </div>
        <nav className="flex-grow overflow-y-auto px-4">
          <ul className="space-y-2">
            <li>
              <a className="flex items-center gap-3 rounded-lg bg-primary/20 px-3 py-2 dark:bg-primary/30" href="#">
                <span className="material-symbols-outlined text-primary dark:text-blue-300">chat_bubble</span>
                <p className="text-sm font-medium text-primary dark:text-blue-200">Chat with Preet (Broker)</p>
              </a>
            </li>
            <li>
              <a className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800" href="#">
                <span className="material-symbols-outlined text-gray-500">notifications_active</span>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">System Notifications</p>
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Chat Area */}
      <section className="col-span-12 flex flex-col bg-white dark:bg-background-dark md:col-span-8 lg:col-span-6">
        <div className="flex shrink-0 items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
          <div>
            <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-white">Conversation with Preet</h3>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
              </span>
              <p className="text-sm text-green-600 dark:text-green-400">Online</p>
            </div>
          </div>
        </div>
        
        <div className="flex-grow space-y-6 overflow-y-auto p-4">
          {messages.map((msg) => (
             <div key={msg.id} className={`flex items-end gap-3 ${msg.type === 'sent' ? 'justify-end' : ''}`}>
                {msg.type === 'received' && (
                  <div className="bg-cover bg-center bg-no-repeat size-10 shrink-0 rounded-full" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDUhcHgXJFmTuYllWOLdydRUHewQq2y8AXpP28hkz_0yAxOnzaGWyCA6zGuNlNv4FKZ6hJAlzZQYR5UOGvNzsW2MXAHlVPnFVe5j2dEV5i8MOSbpJC3HV6narV95COSuPn5c0Xq6Q-OkWKVA32hNDWYJgnoBSbydc-VB_WLEtxm_4eLcV3rxTyqTBU18vSGGbxekXhv_mb72jFpugvJurfSCpStwH-sq_VnREyV0g3SfmBeBeHCBqncjDBTux3nixw3DIfe38kUK3M")'}}></div>
                )}
                <div className={`flex flex-col gap-1 ${msg.type === 'sent' ? 'items-end' : 'items-start'}`}>
                  <div className="flex items-center gap-2">
                    {msg.type === 'sent' && <p className="text-xs text-gray-500 dark:text-gray-400">{msg.time}</p>}
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{msg.sender}</p>
                    {msg.type === 'received' && <p className="text-xs text-gray-500 dark:text-gray-400">{msg.time}</p>}
                  </div>
                  <p className={`flex max-w-sm rounded-lg px-4 py-3 text-base font-normal leading-normal ${msg.type === 'received' ? 'bg-[#F0F2F5] dark:bg-gray-800 text-gray-800 dark:text-gray-200' : 'bg-primary text-white'}`}>
                    {msg.text}
                  </p>
                </div>
                {msg.type === 'sent' && (
                   <div className="bg-cover bg-center bg-no-repeat size-10 shrink-0 rounded-full" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD0kIkhanVT6QfjCutNQbyQzbaa1FLT7aZcVIS7pMjPsfqnyqMnbLjDuykwyaXcaZWsGTvUIx4SoKe1iNWiRAK4cpe1J-8ORapsu-evTB7OG7dhz30ZkZiWOsOXZ1tF8jduyXJcmnpAf4HZPYGFtYmaRFt7wEv2fD4BFxqO_Jy4JnkEHYlv1flEB9TGj8oF0CqrRLxeFfDLwaJmopj8UPmsc2Eg0YENw3AMrDp5AVUMuqnI8rwvxsTCwH2kI4a66giv1B1mYzEp884")'}}></div>
                )}
             </div>
          ))}
        </div>

        <div className="mt-auto shrink-0 border-t border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-blue-300">
              <span className="material-symbols-outlined">attach_file</span>
            </button>
            <input 
              className="flex-grow rounded-lg border-gray-200 bg-gray-100 px-4 py-2 focus:border-primary focus:ring-2 focus:ring-primary dark:border-gray-700 dark:bg-gray-800 dark:text-white" 
              placeholder="Type your message..." 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} className="flex h-10 items-center justify-center rounded-lg bg-primary px-6 text-sm font-bold text-white hover:bg-primary/90">
              <span>Send</span>
            </button>
          </div>
        </div>
      </section>

      {/* Info Sidebar */}
      <aside className="hidden flex-col border-l border-gray-200 bg-[#f6f7f8] p-6 dark:border-gray-700 dark:bg-[#121920] lg:col-span-3 lg:flex">
        <div className="space-y-8">
          <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
            <h4 className="mb-4 text-base font-bold text-gray-900 dark:text-white">About Preet</h4>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 size-20 rounded-full bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCqaAHXodJu4QEerIb4wxzhVEfsGrIiFTXeAJ12aupmtCiBFoiDyjfmYRqWG-3cJT6R02E_XDcrK0jTUq4zKTrpQUQzVeYvAAQmdaz1dS20y7kDHCx32Lq-BE5bnFx9-knU3JqeDxM4vhLk3dW060hnM5yqNyoXY-ZpBYQbNy3iwWh51omiJjSqFHvPDSv9U6ld6pWLniR1DHESJV5SLqrKvlj4pOrRIS0fOm98LRKTTB4nVHezzKjaYf9JEMDRpEtfVexHtu-1Jlk")'}}></div>
              <p className="font-bold text-gray-900 dark:text-white">Preet Pawar</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Senior Mortgage Broker</p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Preet has over 10 years of experience helping expats navigate the German financial landscape.</p>
            </div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
            <h4 className="mb-4 text-base font-bold text-gray-900 dark:text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a className="flex items-center gap-3 text-sm font-medium text-primary hover:underline dark:text-blue-300" href="#">
                  <span className="material-symbols-outlined text-lg">upload_file</span>
                  <span>Upload Documents</span>
                </a>
              </li>
              <li>
                <a className="flex items-center gap-3 text-sm font-medium text-primary hover:underline dark:text-blue-300" href="#">
                  <span className="material-symbols-outlined text-lg">description</span>
                  <span>View Application Status</span>
                </a>
              </li>
              <li>
                <a className="flex items-center gap-3 text-sm font-medium text-primary hover:underline dark:text-blue-300" href="#">
                  <span className="material-symbols-outlined text-lg">help_outline</span>
                  <span>Visit Help Center</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Chat;