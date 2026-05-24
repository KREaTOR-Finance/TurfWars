'use client';

import React from 'react';
import { motion } from 'framer-motion';
import HolographicHero from './components/HolographicHero';

export default function TurfWarsWelcome() {
  return (
    <div className="min-h-screen bg-[#0a0c12] text-[#e2e8f0] selection:bg-[#22c55e] selection:text-black">
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 border-b border-[#1f2937] bg-[#0a0c12]/95 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-[#22c55e]" />
            <span className="font-semibold tracking-[-0.02em] text-lg">Turf Wars</span>
          </div>

          <div className="flex items-center gap-8 text-sm font-medium">
            <a href="#education" className="nav-link text-[#94a3b8] hover:text-white">Lore</a>
            <a href="#world" className="nav-link text-[#94a3b8] hover:text-white">The World</a>
            <a href="#architecture" className="nav-link text-[#94a3b8] hover:text-white">Architecture</a>
            <a href="#mobile" className="nav-link text-[#94a3b8] hover:text-white">Mobile First</a>
            <a href="#play" className="nav-link text-[#94a3b8] hover:text-white">Play</a>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <a 
              href="https://github.com/KREaTOR-Finance/TurfWars" 
              target="_blank"
              className="px-4 py-2 rounded-full border border-[#1f2937] hover:bg-[#11151f] transition-colors"
            >
              GitHub
            </a>
            <a 
              href="#play" 
              className="px-5 py-2 rounded-full bg-[#22c55e] text-black font-semibold hover:bg-[#16a34a] transition-colors"
            >
              Play on Seeker
            </a>
          </div>
        </div>
      </nav>

      {/* Official Welcome Screen - Seeker Devices Mobile dApp Store */}
      <section className="tactical-grid border-b border-[#1f2937] min-h-[100dvh] flex items-center">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="mb-4 text-[#22c55e] text-sm tracking-[3px] font-medium">SEEKER DEVICES • SOLANA MOBILE</div>

          {/* Big glowing title */}
          <h1 className="text-[72px] md:text-[92px] font-bold tracking-[-4.5px] leading-[0.92] mb-4">
            TURF WARS
          </h1>
          <div className="text-3xl md:text-4xl tracking-[-1.5px] text-[#22c55e] font-light mb-8">
            THE CRYPTOVERSE
          </div>

          {/* Holographic subtitle */}
          <p className="text-2xl md:text-3xl text-[#94a3b8] tracking-tight mb-10 max-w-3xl mx-auto">
            The war for the future of decentralized finance has begun.
          </p>

          {/* Body copy */}
          <div className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-[#cbd5e1] space-y-4 mb-12">
            <p>Four Houses. One continent. Infinite SKR.</p>
            <p>Stake. Command. Conquer.</p>
            <p className="pt-4 text-[#a1a1aa]">
              The Cryptoverse is not a game.<br />
              It is the last free territory in a world of centralized chains.
            </p>
            <p className="pt-4 text-xl text-white font-medium tracking-tight">
              Welcome, Seeker.<br />
              Your House awaits.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#education" 
              className="inline-flex h-14 items-center justify-center rounded-full bg-white px-10 text-lg font-semibold text-black hover:bg-[#f1f5f9] transition-all active:scale-[0.985]"
            >
              Enter the Cryptoverse
            </a>
            <a 
              href="#play" 
              className="inline-flex h-14 items-center justify-center rounded-full border border-[#334155] px-10 text-lg font-medium hover:bg-[#11151f] transition-all"
            >
              Play on Seeker
            </a>
          </div>
        </div>
      </section>

      {/* AAA Holographic Three.js Hero */}
      <div className="max-w-6xl mx-auto px-6 -mt-8 relative z-10">
        <HolographicHero />
        <p className="text-center text-xs text-[#475569] tracking-[2px] mt-3">A living, breathing representation of the Cryptoverse</p>
      </div>

      {/* Official Education / Onboarding Page – Full Lore */}
      <section id="education" className="section max-w-3xl mx-auto px-6 pt-20 pb-24">
        <div className="text-center mb-12">
          <div className="text-[#22c55e] text-xs tracking-[3px] font-medium mb-3">THE CRYPTOVERSE LORE</div>
          <h2 className="text-5xl font-semibold tracking-[-2px]">Why the Battle for the Cryptoverse?</h2>
        </div>

        <div className="prose prose-invert max-w-none text-[#cbd5e1] text-[15px] leading-relaxed space-y-8">
          <motion.p 
            className="text-lg text-[#e2e8f0]"
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
          >
            In the year 2026, the blockchain world fractured.
          </motion.p>

          <p>
            What began as a simple experiment in liquid staking — SKR — became the most powerful economic force ever created. 
            As SKR yield flowed through the Solana Mobile ecosystem, four great Houses rose from the chaos, each claiming divine right 
            over the newly formed Cryptoverse — a living, holographic continent born from the convergence of DeFi, Layer-1s, memes, and validator networks.
          </p>

          <p>
            The <strong className="text-white">Genesis Core</strong> — the glowing heart of the continent — is the source of all power. 
            It continuously mints raw influence that flows into every county. Whoever controls the Core controls the flow of SKR itself.
          </p>

          <p>
            But the Core cannot be owned by one House alone.<br />
            <span className="text-[#f4d35e]">So the war began.</span>
          </p>

          {/* The Four Houses with nice blurbs */}
          <div className="pt-8">
            <h3 className="text-[#22c55e] text-sm tracking-[2px] font-medium mb-6 not-prose">THE FOUR HOUSES — CHOOSE YOUR ALLEGIANCE</h3>

            <div className="grid md:grid-cols-2 gap-5 not-prose">
              {[
                { 
                  name: "House Aethel", 
                  color: "#A8D5FF", 
                  tag: "Order & Protocol", 
                  blurb: "They believe the Cryptoverse must be governed by immutable rules and fair yield distribution. The shield of the Genesis Core." 
                },
                { 
                  name: "House Cinder", 
                  color: "#FF8A5B", 
                  tag: "Dominance & Expansion", 
                  blurb: "They see the continent as raw material to be conquered. The spear that will forge a new financial empire." 
                },
                { 
                  name: "House Vesper", 
                  color: "#7DD3C0", 
                  tag: "Vision & Shadows", 
                  blurb: "They move through the fog of war with superior intelligence and alliances. The unseen hand that decides battles before they begin." 
                },
                { 
                  name: "House Aurelian", 
                  color: "#F4D35E", 
                  tag: "Wealth & Elegance", 
                  blurb: "They build the richest territories and the strongest economies. The golden thread that binds power and prosperity." 
                },
              ].map((house, index) => (
                <motion.div 
                  key={index}
                  className="card p-5 rounded-2xl border-l-4"
                  style={{ borderColor: house.color }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-baseline gap-2 mb-1">
                    <div className="font-semibold text-xl" style={{ color: house.color }}>{house.name}</div>
                    <div className="text-[10px] tracking-widest text-[#64748b] font-mono">{house.tag}</div>
                  </div>
                  <p className="text-[#94a3b8] text-sm leading-snug">{house.blurb}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <p className="pt-6 text-[#a1a1aa]">
            Each House claims the same justification:<br />
            <span className="text-white font-medium">“Only we can protect the Genesis Core from collapse… or from the others.”</span>
          </p>

          <p>
            The truth is simpler:<br />
            The Cryptoverse is finite. SKR yield is finite. The one House that controls the majority of counties will control the economic destiny of the entire Solana Mobile ecosystem.
          </p>

          {/* The Battle at Hand */}
          <div className="pt-8 border-t border-[#1f2937]">
            <h3 className="text-[#22c55e] text-sm tracking-[2px] font-medium mb-4 not-prose">THE BATTLE AT HAND</h3>
            <p>
              This is not a simulation.<br />
              This is a living, autonomous on-chain war.
            </p>
            <p>
              Every 6 hours the checkpoints fire.<br />
              Every decree is a public declaration of intent.<br />
              Every county you claim generates real SKR-backed power for your House.
            </p>
            <p>
              There are no NPCs.<br />
              There are no game masters.<br />
              There is only you, your faction, and the unbreakable rules of the blockchain.
            </p>
            <p className="pt-4">
              The war will continue until only one House remains standing.<br />
              When that day comes, the victors will rewrite the rules of decentralized finance itself.
            </p>
          </div>
        </div>

        {/* Powerful closing line */}
        <div className="mt-16 pt-8 border-t border-[#1f2937] text-center">
          <p className="text-2xl font-semibold tracking-tight text-white">
            Stake your SKR.<br />
            Choose your House.<br />
            Write the next chapter of the Cryptoverse.
          </p>
        </div>
      </section>

      {/* The World (kept for visual continuity) */}
      <section id="world" className="section max-w-6xl mx-auto px-6 pt-20 pb-16">
        <div className="max-w-2xl mb-12">
          <div className="text-[#22c55e] text-sm tracking-[2px] font-medium mb-3">THE CRYPTOVERSE</div>
          <h2 className="text-5xl font-semibold tracking-[-2px]">43 counties. 4 Houses. One map that never sleeps.</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: "House Aethel", color: "var(--aethel)", desc: "Discipline & Defense. The unbreakable line." },
            { name: "House Cinder", color: "var(--cinder)", desc: "Aggression & Expansion. They take what they want." },
            { name: "House Vesper", color: "var(--vesper)", desc: "Strategy & Shadows. They strike when you least expect it." },
            { name: "House Aurelian", color: "var(--aurelian)", desc: "Wealth & Diplomacy. They always have a better offer." },
          ].map((house, i) => (
            <div key={i} className="card p-6 rounded-2xl">
              <div className="text-2xl font-semibold mb-3" style={{ color: house.color }}>{house.name}</div>
              <p className="text-[#94a3b8]">{house.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-[#64748b] max-w-3xl">
          Every county has unique strategic value. Genesis (the center) can never be captured and feeds loyalists to the entire map. 
          Capitals are the only way to eliminate a House — and they can only be attacked once you own every adjacent county.
        </p>
      </section>

      {/* How the War Actually Works */}
      <section id="how" className="section bg-[#11151f] border-y border-[#1f2937]">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="max-w-2xl mb-12">
            <div className="text-[#22c55e] text-sm tracking-[2px] font-medium mb-3">THE RHYTHM OF WAR</div>
            <h3 className="text-5xl font-semibold tracking-[-2px]">Peacetime is a lie. The map is always moving.</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="card p-8 rounded-3xl">
              <div className="text-[#22c55e] text-xs tracking-[2px] mb-4">EVERY 6 HOURS</div>
              <h4 className="text-2xl font-semibold mb-4">Autonomous Checkpoints</h4>
              <p className="text-[#94a3b8]">
                The chain itself resolves the map. Troops decay in supply lines, new loyalists are born from Genesis and Barracks, 
                and battles are settled with perfect, deterministic rules. No admin. No downtime.
              </p>
            </div>

            <div className="card p-8 rounded-3xl">
              <div className="text-[#22c55e] text-xs tracking-[2px] mb-4">48-HOUR WINDOWS</div>
              <h4 className="text-2xl font-semibold mb-4">Public Decrees</h4>
              <p className="text-[#94a3b8]">
                Any House can declare war on a county. The entire map knows the exact time the battle will resolve. 
                You get one active decree at a time — offensive or defensive. Choose wisely. The rebuttal system lets defenders strike back.
              </p>
            </div>

            <div className="card p-8 rounded-3xl">
              <div className="text-[#22c55e] text-xs tracking-[2px] mb-4">CAPITAL SIEGE</div>
              <h4 className="text-2xl font-semibold mb-4">Last House Standing</h4>
              <p className="text-[#94a3b8]">
                To kill a House you must fully encircle their Capital. When it falls, every defending troop transfers to the victor. 
                The eliminated House is gone. Its players become refugees who must apply to join surviving factions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Solana Architecture — The Deep Explanation */}
      <section id="architecture" className="section max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-3xl mb-12">
          <div className="text-[#22c55e] text-sm tracking-[2px] font-medium mb-3">WHY THIS IS ACTUALLY ON SOLANA</div>
          <h3 className="text-5xl font-semibold tracking-[-2px] leading-none">Two layers. One source of truth.</h3>
        </div>

        <div className="space-y-12 text-lg">
          <div>
            <h4 className="font-semibold text-2xl mb-3 text-[#F4D35E]">L1 — The Economy Layer</h4>
            <p className="text-[#94a3b8] max-w-4xl">
              You stake real SKR (Solana Mobile token) into the Turf Wars Vault on Solana mainnet. The vault delegates into the official Guardian stake pool. 
              Every 48 hours the yield is split automatically: <span className="text-white font-medium">8% becomes $TURF</span> (your in-game power), 
              10% goes to the game Treasury. $TURF is deliberately non-transferable and non-cashable. It only exists to buy troops, influence, and surges.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-2xl mb-3 text-[#7DD3C0]">MagicBlock Ephemeral Rollups — The Game Layer</h4>
            <p className="text-[#94a3b8] max-w-4xl">
              All the actual war — troop deployments, decree voting, 6-hour checkpoint resolution, decay, Capital sieges — happens inside 12-hour 
              Ephemeral Rollup sessions. This gives us gasless transactions, near-instant finality, and permissionless automated cranks that resolve the map 
              every 6 hours even if no human is online. When a session ends, the final state is committed back to L1.
            </p>
            <p className="mt-4 text-[#64748b] max-w-4xl text-base">
              Session Keys let you create a scoped 12-hour key with one Face ID / biometric prompt. Every action inside the ER (deploy, recall, vote, surge) 
              is signed with that key — completely gasless and feels instant on a Seeker.
            </p>
          </div>

          <div className="pt-6 border-t border-[#1f2937]">
            <p className="font-medium">The only server is the blockchain.</p>
            <p className="mt-2 text-[#64748b]">
              There is no central database. There is no company that can pause the game, change the rules, or rug the map. 
              The programs enforce every rule. The cranks are permissionless. Your phone is just an extremely beautiful client.
            </p>
          </div>
        </div>
      </section>

      {/* Mobile First */}
      <section id="mobile" className="section bg-[#11151f] border-y border-[#1f2937]">
        <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-[#22c55e] text-sm tracking-[2px] font-medium mb-3">BUILT FOR THE POCKET</div>
            <h3 className="text-5xl font-semibold tracking-[-2px] leading-none mb-6">This is a phone game that respects your time and your attention.</h3>
            <ul className="space-y-3 text-lg text-[#94a3b8]">
              <li>• One biometric prompt creates a 12-hour gasless session key</li>
              <li>• Push notifications that actually feel like war dispatches</li>
              <li>• The 3D map is designed to be glanced at on the train, not studied on a desk</li>
              <li>• Real-time state from MagicBlock feels alive even when you’re AFK</li>
            </ul>
          </div>
          <div className="text-[#64748b] text-lg">
            Most players will experience Turf Wars on a Seeker or high-end Android. That’s not a nice-to-have — it’s the entire point. 
            The 3D hex globe, the haptic feedback on troop movements, the ability to check the state of the war in 8 seconds while standing in line… 
            this is what the game was built for.
          </div>
        </div>
      </section>

      {/* See It In Action */}
      <section id="play" className="section max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="text-[#22c55e] text-sm tracking-[2px] font-medium mb-3">NO WAITING</div>
          <h3 className="text-5xl font-semibold tracking-[-2px]">The prototype is already running.</h3>
        </div>

        <div className="max-w-2xl mx-auto text-center text-xl text-[#94a3b8] mb-10">
          We have a live, interactive 3D hex map prototype with real checkpoint simulation, active decree banner, troop counts, 
          and the core mechanics you just read about.
        </div>

        <div className="bg-[#11151f] border border-[#1f2937] rounded-3xl p-10 text-center">
          <p className="font-mono text-sm text-[#64748b] mb-4">ON YOUR MACHINE (RIGHT NOW)</p>
          <div className="font-mono text-sm bg-black p-4 rounded-xl text-left mb-6 inline-block">
            cd TurfWars/mobile<br />
            npx expo start --web
          </div>
          <p className="text-[#64748b] mb-6">Or load it on a real Android device. The 3D map, checkpoint button, and county inspector all work today.</p>
          
          <div className="text-xs text-[#475569]">
            The prototype server is currently running inside our development environment on port 8081.<br />
            For the real experience, run it locally as shown above.
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1f2937] py-12 text-center text-xs text-[#475569]">
        The only server is the blockchain. • Built for Solana Mobile.
      </footer>
    </div>
  );
}
