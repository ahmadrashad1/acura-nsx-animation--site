"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Twitter, Linkedin } from "lucide-react";

export function Footer() {
    return (
        <footer className="relative bg-[#050505] border-t border-white/5 pt-24 pb-12 overflow-hidden">
            {/* Background Accent */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-acura-red/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
                    {/* Brand Section */}
                    <div className="col-span-1 md:col-span-1">
                        <span className="text-xl font-bold tracking-tighter text-white mb-6 block">ACURA NSX</span>
                        <p className="text-sm text-white/40 leading-relaxed font-light">
                            Crafting the future of precision performance through electrification and engineering mastery.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/60 font-bold mb-8">Experience</h4>
                        <ul className="space-y-4">
                            {["Overview", "Engineering", "Design", "Performance", "Technology"].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-sm text-white/30 hover:text-white transition-colors duration-300 font-light">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/60 font-bold mb-8">Support</h4>
                        <ul className="space-y-4">
                            {["Service Centers", "Vehicle Recall", "Owner Manuals", "Warranty", "Contact Us"].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-sm text-white/30 hover:text-white transition-colors duration-300 font-light">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/60 font-bold mb-8">Contact</h4>
                        <ul className="space-y-6">
                            <li className="flex items-center gap-4 group">
                                <div className="p-2 border border-white/5 rounded-full group-hover:bg-white/5 transition-colors">
                                    <Mail className="w-4 h-4 text-white/40" />
                                </div>
                                <span className="text-sm text-white/40 font-light group-hover:text-white transition-colors">concierge@acura.com</span>
                            </li>
                            <li className="flex items-center gap-4 group">
                                <div className="p-2 border border-white/5 rounded-full group-hover:bg-white/5 transition-colors">
                                    <Phone className="w-4 h-4 text-white/40" />
                                </div>
                                <span className="text-sm text-white/40 font-light group-hover:text-white transition-colors">1-800-ACURA-NSX</span>
                            </li>
                            <li className="flex items-center gap-4 group">
                                <div className="p-2 border border-white/5 rounded-full group-hover:bg-white/5 transition-colors">
                                    <MapPin className="w-4 h-4 text-white/40" />
                                </div>
                                <span className="text-sm text-white/40 font-light group-hover:text-white transition-colors">Torrance, California</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:row justify-between items-center gap-8">
                    <div className="flex gap-8">
                        <Instagram className="w-5 h-5 text-white/20 hover:text-white transition-colors cursor-pointer" />
                        <Twitter className="w-5 h-5 text-white/20 hover:text-white transition-colors cursor-pointer" />
                        <Linkedin className="w-5 h-5 text-white/20 hover:text-white transition-colors cursor-pointer" />
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-white/20 font-medium">
                        © 2024 Acura. All rights reserved. Precision Crafted Performance.
                    </p>
                </div>
            </div>
        </footer>
    );
}
