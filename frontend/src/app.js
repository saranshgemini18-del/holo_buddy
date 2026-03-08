import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Legal = ({ title, children, setView }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl mx-auto py-20 px-6"
    >
        <h2 className="text-4xl font-black text-cyan-400 mb-8 text-center">{title}</h2>
        <div className="text-gray-300 leading-relaxed mb-12 text-lg space-y-6">
            {children}
        </div>
        <div className="flex justify-center">
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setView('home')}
                className="text-white border border-white/20 px-8 py-3 rounded-full hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300"
            >
                Back Home
            </motion.button>
        </div>
    </motion.div>
);

const App = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('');
    const [view, setView] = useState('home'); // Navigation: home, privacy, contact

    const handleJoin = async (e) => {
        e.preventDefault();
        setStatus('Ruko bhai, entry ho rahi hai...');

        try {
            const response = await fetch('http://localhost:5000/join-waitlist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });

            if (response.ok) {
                setStatus('🚀 Swagat hai! Mail check kar lo.');
                setEmail('');
            } else {
                setStatus('❌ Kuch gadbad hai, check Gmail App Password.');
            }
        } catch (err) {
            console.error('Waitlist join error:', err);
            setStatus('⚠️ Backend chalu karo pehle (python server.py).');
        }
    };



    return (
        <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden relative selection:bg-cyan-500/30 selection:text-cyan-200">
            {/* Animated Background Glow */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                        x: [0, 50, 0],
                        y: [0, -30, 0]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/30 blur-[120px] rounded-full"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.3, 0.6, 0.3],
                        x: [0, -40, 0],
                        y: [0, 40, 0]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-600/30 blur-[120px] rounded-full"
                />
            </div>

            {/* Navbar */}
            <nav className="relative z-10 flex justify-between items-center p-8 max-w-6xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-2xl font-black tracking-tighter cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => setView('home')}
                >
                    HOLO<span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">BUDDY</span>
                </motion.h1>
                <div className="flex gap-6 text-xs uppercase tracking-widest text-gray-500 font-bold">
                    <motion.button
                        whileHover={{ color: '#fff' }}
                        onClick={() => setView('contact')}
                        className="transition-colors"
                    >
                        Contact
                    </motion.button>
                </div>
            </nav>

            {/* Main Content */}
            <div className="relative z-10 min-h-[70vh] flex items-center justify-center">
                <AnimatePresence mode="wait">
                    {view === 'home' ? (
                        <motion.div
                            key="home"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5, staggerChildren: 0.1 }}
                            className="flex flex-col items-center justify-center text-center px-6 w-full max-w-3xl"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="px-5 py-2 mb-8 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                            >
                                Beta v0.1: Training with Reddit Data
                            </motion.div>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-[1.1]"
                            >
                                AI THAT <br />
                                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                                    KEEPS IT REAL.
                                </span>
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="max-w-xl text-gray-400 mb-12 text-lg md:text-xl leading-relaxed"
                            >
                                Bhai, robot se baat karke thak gaye? Meet HoloBuddy—the AI friend that speaks your language and catches your vibe.
                            </motion.p>

                            <motion.form
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                onSubmit={handleJoin}
                                className="flex flex-col md:flex-row gap-4 w-full max-w-lg relative group"
                            >
                                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email daalo bhai..."
                                    className="relative bg-black border border-white/10 px-6 py-4 rounded-2xl flex-1 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white placeholder-gray-600 transition-all shadow-inner"
                                    required
                                />
                                <motion.button
                                    whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(34,211,238,0.5)" }}
                                    whileTap={{ scale: 0.95 }}
                                    className="relative bg-cyan-500 text-black font-black px-8 py-4 rounded-2xl transition-all"
                                >
                                    Join Waitlist
                                </motion.button>
                            </motion.form>

                            {status && (
                                <motion.p
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="mt-6 text-sm font-mono text-cyan-400 uppercase tracking-widest bg-cyan-500/10 px-4 py-2 rounded-lg border border-cyan-500/20"
                                >
                                    {status}
                                </motion.p>
                            )}
                        </motion.div>
                    ) : view === 'privacy' ? (
                        <Legal key="privacy" title="Privacy Policy" setView={setView}>
                            <p className="text-sm text-cyan-400 uppercase tracking-widest font-mono">Last Updated: March 2026</p>
                            <p>Bhai, privacy ekdum tight hai. Welcome to HoloBuddy's Privacy Policy. We value your trust and are completely transparent about how we handle your information.</p>

                            <h3 className="text-xl font-bold text-white mt-8 mb-2">1. Data We Collect</h3>
                            <p className="text-gray-400">We only collect the essentials: your email address when you join our waitlist, and basic usage analytics to improve our AI models. Tera data hum kisi ko nahi bechte.</p>

                            <h3 className="text-xl font-bold text-white mt-8 mb-2">2. How We Use Your Data</h3>
                            <p className="text-gray-400">Your email is strictly used for product updates, beta access notifications, and account management. Anonymous chat logs are used to train the HoloBuddy conversational model to keep the vibe authentic and real.</p>

                            <h3 className="text-xl font-bold text-white mt-8 mb-2">3. Data Security</h3>
                            <p className="text-gray-400">We use industry-standard encryption to protect your data. Your information is stored securely and access is strictly limited to core team members.</p>

                            <h3 className="text-xl font-bold text-white mt-8 mb-2">4. Your Rights</h3>
                            <p className="text-gray-400">You can request to view, export, or permanently delete your data at any time by contacting our support squad.</p>
                        </Legal>
                    ) : (
                        <Legal key="contact" title="Contact Us" setView={setView}>
                            <div className="text-center space-y-6">
                                <p>Koi baat karni ho ya feedback dena ho? Drop us a mail!</p>
                                <p className="font-bold text-cyan-400 mt-4 text-3xl">consumer.holobuddy@gmail.com</p>
                            </div>
                        </Legal>
                    )}
                </AnimatePresence>
            </div>

            {/* Footer */}
            <motion.footer
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="fixed bottom-0 w-full p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 uppercase tracking-widest border-t border-white/5 bg-black/50 backdrop-blur-md z-20"
            >
                <div>© 2026 HOLOBUDDY AI</div>
                <div className="flex gap-6">
                    <button onClick={() => setView('privacy')} className="hover:text-white transition-colors">Privacy</button>
                    <button className="hover:text-white transition-colors">Terms</button>
                </div>
            </motion.footer>
        </div>
    );
};

export default App;