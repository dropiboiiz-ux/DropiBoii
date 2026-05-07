/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  Server, 
  Cpu, 
  MessageSquare, 
  Copy, 
  Check, 
  Shield, 
  Code2, 
  ExternalLink, 
  Layout, 
  Users, 
  ChevronRight,
  Globe
} from 'lucide-react';
import React, { useState, useCallback } from 'react';

const SkillBar = ({ name, progress }: { name: string; progress: number }) => (
  <div className="mb-6">
    <div className="flex justify-between items-center mb-2">
      <span className="font-display text-xs tracking-widest uppercase text-white/70">{name}</span>
      <span className="font-mono text-xs text-neon-red">{progress}%</span>
    </div>
    <div className="h-1.5 w-full bg-white/5 overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${progress}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full bg-neon-red shadow-[0_0_10px_#ff003c]"
      />
    </div>
  </div>
);

const GlowCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={`glass neon-border p-6 rounded-none relative overflow-hidden group ${className}`}
  >
    <div className="absolute top-0 left-0 w-1 h-full bg-neon-red scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-500" />
    {children}
  </motion.div>
);

export default function App() {
  const [copied, setCopied] = useState(false);
  const ipAddress = "play.grapesmp.in";

  const copyToClipboard = useCallback(() => {
    navigator.clipboard.writeText(ipAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <div className="min-h-screen relative font-sans selection:bg-neon-red/30">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,0,60,0.05)_0%,_transparent_50%)]" />
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="scanline" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Navigation / Header */}
        <nav className="flex justify-between items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <Shield className="w-8 h-8 text-neon-red group-hover:animate-pulse" />
            <span className="font-display font-black text-xl tracking-tighter">DROPI<span className="text-neon-red">BOII</span></span>
          </motion.div>
          <div className="hidden md:flex gap-8">
            {['Expertise', 'Skills', 'Projects', 'Connect'].map((item) => (
              <motion.a 
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ y: -2, color: '#ff003c' }}
                className="font-display text-[10px] uppercase tracking-[0.3em] text-white/50 transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </nav>

        {/* Hero Section */}
        <section className="mb-48">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-neon-red/10 border border-neon-red/30 mb-8">
                <div className="w-2 h-2 rounded-full bg-neon-red animate-ping" />
                <span className="text-[10px] font-display uppercase tracking-widest text-neon-red">System Online</span>
              </div>
              <h1 className="font-display text-7xl md:text-9xl font-black mb-6 leading-none tracking-tighter italic">
                <span className="glitch-text" data-text="DropiBoii">DropiBoii</span>
              </h1>
              <p className="font-display text-white/60 text-lg md:text-xl max-w-xl mb-12 tracking-wide">
                Professional Coder <span className="text-neon-red">/</span> Server Architect <span className="text-neon-red">/</span> Discord Specialist
              </p>
              
              <div className="flex flex-wrap gap-8 items-center">
                <div className="flex flex-col">
                  <span className="text-3xl font-display font-black text-white">4+</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/40">Years Experience</span>
                </div>
                <div className="w-full h-px lg:w-48 bg-white/10" />
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-neon-red font-display text-xs uppercase tracking-[0.2em] font-bold shadow-[0_0_20px_rgba(255,0,60,0.5)] hover:shadow-[0_0_35px_rgba(255,0,60,0.8)] transition-all"
                >
                  Initiate Connection
                </motion.button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative aspect-square flex items-center justify-center pointer-events-none"
            >
              {/* Abstract High-Tech Visual */}
              <div className="absolute w-[80%] h-[80%] border border-neon-red/20 rotate-45 animate-[spin_20s_linear_infinite]" />
              <div className="absolute w-[60%] h-[60%] border border-neon-purple/20 -rotate-12 animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute w-[40%] h-[40%] border border-white/10 rotate-90" />
              <Server className="w-32 h-32 text-neon-red opacity-80" />
            </motion.div>
          </div>
        </section>

        {/* About / Expertise */}
        <section id="expertise" className="mb-48 pt-20">
          <div className="mb-16">
            <h2 className="font-display text-4xl mb-2 flex items-center gap-4">
              <span className="text-white">Expertise</span>
              <div className="h-px w-24 bg-neon-red" />
            </h2>
            <p className="text-white/40 uppercase tracking-[0.2em] text-xs">Technical Background & Roles</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <GlowCard>
              <Users className="w-10 h-10 text-neon-red mb-6" />
              <h3 className="font-display text-lg mb-4 text-white">Discord Specialist</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Expert in building high-engagement communities. Specialized in advanced server architecture, permissions systems, and seamless user experiences.
              </p>
            </GlowCard>
            <GlowCard>
              <Cpu className="w-10 h-10 text-neon-purple mb-6" />
              <h3 className="font-display text-lg mb-4 text-white">Bot Developer</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Architecting custom automated solutions. From utility bots to complex moderation systems, I build robust tools that scale with your community.
              </p>
            </GlowCard>
            <GlowCard>
              <Server className="w-10 h-10 text-white mb-6" />
              <h3 className="font-display text-lg mb-4 text-white">Infrastructure Owner</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Former Minecraft Server Hosting owner. Deep understanding of high-concurrency game server environments and large-scale hosting management.
              </p>
            </GlowCard>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="mb-48 pt-20">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <div className="mb-16">
                <h2 className="font-display text-4xl mb-2 flex items-center gap-4">
                  <span className="text-white">Stack</span>
                  <div className="h-px w-24 bg-neon-purple" />
                </h2>
                <p className="text-white/40 uppercase tracking-[0.2em] text-xs">Primary Coding Languages</p>
              </div>
              <SkillBar name="Python / Backend" progress={92} />
              <SkillBar name="Node.js / JS Core" progress={88} />
              <SkillBar name="System Automation" progress={95} />
            </div>

            <div>
              <div className="mb-16">
                <h2 className="font-display text-4xl mb-2 flex items-center gap-4">
                  <span className="text-white">Infrastructure</span>
                  <div className="h-px w-24 bg-white/20" />
                </h2>
                <p className="text-white/40 uppercase tracking-[0.2em] text-xs">DevOps & Server Administration</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'VPS Installation', icon: Terminal },
                  { name: 'Pterodactyl Wings', icon: Server },
                  { name: 'Full Hosting Setup', icon: Globe },
                  { name: 'Admin Control', icon: Shield },
                ].map((skill) => (
                  <div key={skill.name} className="glass p-6 text-center group cursor-default">
                    <skill.icon className="w-8 h-8 mx-auto mb-4 text-white group-hover:text-neon-purple transition-colors" />
                    <span className="font-display text-[10px] uppercase tracking-widest text-white/60">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mb-48 pt-20">
          <div className="mb-16 text-center">
            <h2 className="font-display text-4xl md:text-6xl mb-4 italic font-black">ACTIVE <span className="text-neon-red">PROTOCOLS</span></h2>
            <p className="text-white/40 uppercase tracking-[0.4em] text-[10px]">Selected Works & Deployments</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="group"
            >
              <div className="relative overflow-hidden mb-6 aspect-video glass neon-border">
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&q=80&w=1000" 
                  alt="GrapeSMP" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-50"
                />
                <div className="absolute inset-0 z-20 flex flex-col justify-end p-8">
                  <span className="font-display text-[10px] uppercase tracking-widest text-neon-red mb-2">Role: Owner</span>
                  <h3 className="font-display text-3xl font-black mb-4 italic">GrapeSMP</h3>
                  <div className="flex items-center gap-4">
                    <div className="glass px-4 py-3 flex-1 flex items-center justify-between font-mono text-sm border-white/20 select-all">
                      <span className="text-neon-red">{ipAddress}</span>
                      <button 
                        onClick={copyToClipboard}
                        className="hover:text-neon-red transition-colors relative"
                      >
                        <AnimatePresence mode="wait">
                          {copied ? (
                            <motion.div 
                              key="check"
                              initial={{ opacity: 0, scale: 0.5 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.5 }}
                            >
                              <Check className="w-4 h-4 text-green-500" />
                            </motion.div>
                          ) : (
                            <motion.div
                              key="copy"
                              initial={{ opacity: 0, scale: 0.5 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.5 }}
                            >
                              <Copy className="w-4 h-4" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                        {copied && (
                          <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[8px] bg-green-500 text-white px-2 py-1 uppercase font-bold whitespace-nowrap">
                            Copied!
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="group"
            >
              <div className="relative overflow-hidden mb-6 aspect-video glass neon-border">
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1000" 
                  alt="Crypto Pay" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-50"
                />
                <div className="absolute inset-0 z-20 flex flex-col justify-end p-8">
                  <span className="font-display text-[10px] uppercase tracking-widest text-neon-purple mb-2">Custom Project / Bot</span>
                  <h3 className="font-display text-3xl font-black mb-4 italic">Crypto Pay</h3>
                  <div className="flex gap-4">
                    <button className="flex-1 px-4 py-3 glass border-neon-purple/30 font-display text-[10px] uppercase tracking-widest hover:bg-neon-purple/20 transition-all flex items-center justify-center gap-2">
                      View Deployment <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Identity & Contact */}
        <section id="connect" className="mb-20 pt-20">
          <div className="glass p-12 md:p-20 relative overflow-hidden text-center max-w-4xl mx-auto">
            <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-white/10 rotate-90 select-none">
              SECURE_LINK_ENCRYPTED
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-black mb-12 italic">ESTABLISH <span className="text-neon-red">CONTACT</span></h2>
            
            <div className="grid md:grid-cols-2 gap-12 text-left mb-16 px-4 md:px-0">
              <div className="space-y-8">
                <div>
                  <h4 className="text-[10px] font-display uppercase tracking-widest text-white/30 mb-2">Primary Network</h4>
                  <p className="font-display text-xl text-white">discord.gg/DropiBoii</p>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-white text-black font-display text-xs uppercase tracking-[0.3em] font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all flex items-center justify-center gap-4"
                >
                  <MessageSquare className="w-4 h-4" /> Join Server
                </motion.button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-[10px] font-display uppercase tracking-widest text-white/30 mb-2">Minecraft Entities</h4>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-neon-purple" />
                      <span className="font-display text-sm uppercase tracking-widest">Java: DropiBoii</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-neon-red" />
                      <span className="font-display text-sm uppercase tracking-widest">Bedrock: .DropiBoiiz</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
              <p className="text-[10px] font-display text-white/20 uppercase tracking-[0.5em]">© 2026 DROPIBOII ARCHIVE // ALL RIGHTS RESERVED</p>
              <div className="flex gap-6">
                {['TW', 'GH', 'DC'].map(platform => (
                  <span key={platform} className="text-[8px] font-display text-white/30 hover:text-neon-red cursor-pointer transition-colors px-2 py-1 border border-white/5">{platform}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
      
      {/* Footer Decoration */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-neon-red via-neon-purple to-neon-red opacity-10" />
    </div>
  );
}

