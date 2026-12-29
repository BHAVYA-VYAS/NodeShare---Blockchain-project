import os
import sys
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

def create_nodeshare_presentation():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    # Color Palette - Modern High-Tech Dark Theme
    BG_COLOR = RGBColor(11, 15, 25)         # Deep Dark Slate
    CARD_BG = RGBColor(20, 27, 45)         # Glass Card Slate
    TEXT_WHITE = RGBColor(255, 255, 255)    # Primary Text
    TEXT_SLATE = RGBColor(180, 195, 220)   # Secondary Text
    CYAN_ACCENT = RGBColor(0, 240, 255)     # Cyan Highlight
    PURPLE_ACCENT = RGBColor(168, 85, 247)  # Purple Accent
    EMERALD_ACCENT = RGBColor(52, 211, 153) # Green Success
    GOLD_ACCENT = RGBColor(251, 191, 36)    # Gold Warning

    def apply_background(slide):
        bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5))
        bg.fill.solid()
        bg.fill.fore_color.rgb = BG_COLOR
        bg.line.color.rgb = BG_COLOR
        return bg

    def add_header(slide, title_text, category_text="NODESHARE • DECENTRALIZED CLOUD ARCHITECTURE"):
        # Category Tag
        cat_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.4), Inches(11.7), Inches(0.4))
        tf_cat = cat_box.text_frame
        tf_cat.word_wrap = True
        p_cat = tf_cat.paragraphs[0]
        p_cat.text = category_text.upper()
        p_cat.font.size = Pt(10)
        p_cat.font.bold = True
        p_cat.font.color.rgb = PURPLE_ACCENT

        # Slide Title
        title_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.7), Inches(11.7), Inches(0.8))
        tf_title = title_box.text_frame
        tf_title.word_wrap = True
        p_title = tf_title.paragraphs[0]
        p_title.text = title_text
        p_title.font.size = Pt(24)
        p_title.font.bold = True
        p_title.font.color.rgb = TEXT_WHITE

    # =========================================================================
    # SLIDE 1: TITLE SLIDE (FACULTY-READY PRESENTATION)
    # =========================================================================
    slide1 = prs.slides.add_slide(blank_layout)
    apply_background(slide1)

    # Decorative Main Outer Card Box
    card1 = slide1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(0.6), Inches(11.733), Inches(6.3))
    card1.fill.solid()
    card1.fill.fore_color.rgb = CARD_BG
    card1.line.color.rgb = PURPLE_ACCENT

    # Main Title Header
    tb1 = slide1.shapes.add_textbox(Inches(1.0), Inches(0.8), Inches(11.333), Inches(1.8))
    tf1 = tb1.text_frame
    tf1.word_wrap = True

    p1 = tf1.paragraphs[0]
    p1.text = "NodeShare: Decentralized Cloud Computing & Storage Marketplace"
    p1.font.size = Pt(28)
    p1.font.bold = True
    p1.font.color.rgb = CYAN_ACCENT
    p1.alignment = PP_ALIGN.CENTER

    p2 = tf1.add_paragraph()
    p2.text = "Engineering Final Project Presentation • Faculty Defense Blueprint"
    p2.font.size = Pt(14)
    p2.font.bold = True
    p2.font.color.rgb = EMERALD_ACCENT
    p2.alignment = PP_ALIGN.CENTER

    # Inner Core Feature Highlights Card Box
    card_bullets = slide1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.2), Inches(2.4), Inches(10.933), Inches(4.2))
    card_bullets.fill.solid()
    card_bullets.fill.fore_color.rgb = RGBColor(15, 20, 35)
    card_bullets.line.color.rgb = CYAN_ACCENT

    tf_b = card_bullets.text_frame
    tf_b.word_wrap = True

    pb_head = tf_b.paragraphs[0]
    pb_head.text = "PROJECT CORE OVERVIEW"
    pb_head.font.size = Pt(16)
    pb_head.font.bold = True
    pb_head.font.color.rgb = GOLD_ACCENT

    faculty_bullets = [
        "Decentralized cloud storage platform that allows users to rent and share unused storage space across a peer-to-peer network.",
        "Blockchain-powered marketplace that manages ownership, storage agreements, payments, and access permissions through smart contracts.",
        "Secure and reliable storage using encryption, distributed file storage, and verification mechanisms to reduce dependence on centralized cloud providers."
    ]

    for fb in faculty_bullets:
        pb = tf_b.add_paragraph()
        pb.text = "🔹 " + fb
        pb.font.size = Pt(14)
        pb.font.bold = True
        pb.font.color.rgb = TEXT_WHITE

    # =========================================================================
    # SLIDE 2: EXECUTIVE SUMMARY & CORE OBJECTIVE
    # =========================================================================
    slide2 = prs.slides.add_slide(blank_layout)
    apply_background(slide2)
    add_header(slide2, "Executive Summary & Core Objective")

    # Card Left: Problem Statement
    c2_left = slide2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(5.6), Inches(5.2))
    c2_left.fill.solid()
    c2_left.fill.fore_color.rgb = CARD_BG
    c2_left.line.color.rgb = PURPLE_ACCENT

    tf2_l = c2_left.text_frame
    tf2_l.word_wrap = True
    p = tf2_l.paragraphs[0]
    p.text = "Centralized Cloud Limitations"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = CYAN_ACCENT

    bullets_l = [
        "Single Point of Failure: Centralized providers (AWS, GCP, Azure) control 65%+ of world cloud infrastructure.",
        "High Monopolistic Pricing: Expensive compute ($9.80/hr H100 GPU) and egress data transfer fees.",
        "Privacy & Lock-In: Unencrypted data stored on corporate servers with vendor lock-in.",
        "Unused Hardware Idle Time: Millions of idle GPUs and storage drives globally generate zero yield."
    ]
    for b in bullets_l:
        p = tf2_l.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    # Card Right: NodeShare Solution
    c2_right = slide2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.6), Inches(5.7), Inches(5.2))
    c2_right.fill.solid()
    c2_right.fill.fore_color.rgb = CARD_BG
    c2_right.line.color.rgb = EMERALD_ACCENT

    tf2_r = c2_right.text_frame
    tf2_r.word_wrap = True
    p = tf2_r.paragraphs[0]
    p.text = "The NodeShare Solution"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = EMERALD_ACCENT

    bullets_r = [
        "Peer-to-Peer DePIN Network: Connects unused global compute/storage hardware directly to buyers.",
        "Separation of Concerns: IPFS handles raw file storage; Ethereum handles trust, payments, & agreements.",
        "Up to 80% Cost Reduction: On-demand GPU compute ($2.49/hr) and storage ($0.05/GB/mo).",
        "Trustless Smart Escrow: Cryptographic Proof-of-Spacetime (PoSt) releases funds automatically without middlemen."
    ]
    for b in bullets_r:
        p = tf2_r.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    # =========================================================================
    # SLIDE 3: NODESHARE SYSTEM ARCHITECTURE
    # =========================================================================
    slide3 = prs.slides.add_slide(blank_layout)
    apply_background(slide3)
    add_header(slide3, "System Architecture: Three-Tier Separation")

    # Tier 1 Box: Client Application
    t1 = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(3.6), Inches(5.2))
    t1.fill.solid()
    t1.fill.fore_color.rgb = CARD_BG
    t1.line.color.rgb = CYAN_ACCENT
    tf = t1.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "1. Client & Application Layer"
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = CYAN_ACCENT
    points1 = [
        "React.js Glassmorphism UI",
        "Client-Side AES-256-GCM File Encryption",
        "File Chunking Engine",
        "MetaMask / Web3 Wallet Interface",
        "Ethers.js Contract Invocation"
    ]
    for pt in points1:
        p = tf.add_paragraph()
        p.text = "✔ " + pt
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_SLATE

    # Tier 2 Box: P2P IPFS Storage Layer
    t2 = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(4.8), Inches(1.6), Inches(3.7), Inches(5.2))
    t2.fill.solid()
    t2.fill.fore_color.rgb = CARD_BG
    t2.line.color.rgb = PURPLE_ACCENT
    tf = t2.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "2. P2P Data Storage Layer"
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = PURPLE_ACCENT
    points2 = [
        "IPFS Content Addressing (CID)",
        "Merkle DAG Data Structure",
        "Distributed Hash Tables (Kademlia DHT)",
        "Multi-Node Chunk Redundancy",
        "Decentralized Storage Providers (APAC Nodes)"
    ]
    for pt in points2:
        p = tf.add_paragraph()
        p.text = "✔ " + pt
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_SLATE

    # Tier 3 Box: Ethereum Blockchain Layer
    t3 = slide3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(8.9), Inches(1.6), Inches(3.6), Inches(5.2))
    t3.fill.solid()
    t3.fill.fore_color.rgb = CARD_BG
    t3.line.color.rgb = EMERALD_ACCENT
    tf = t3.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "3. Ethereum Blockchain Layer"
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = EMERALD_ACCENT
    points3 = [
        "NodeShareEscrow.sol (Solidity ^0.8.20)",
        "Trustless ETH Escrow Locking",
        "Proof-of-Spacetime (PoSt) Verification",
        "Automated Host Revenue Payouts",
        "On-Chain ACL & Access Control Logs"
    ]
    for pt in points3:
        p = tf.add_paragraph()
        p.text = "✔ " + pt
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_SLATE

    # =========================================================================
    # SLIDE 4: CRITICAL VIVA DEFENSE POINT - BLOCKCHAIN VS STORAGE
    # =========================================================================
    slide4 = prs.slides.add_slide(blank_layout)
    apply_background(slide4)
    add_header(slide4, "Core Technical Architecture: Why Files are NOT on Blockchain")

    c4 = slide4.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(11.7), Inches(5.2))
    c4.fill.solid()
    c4.fill.fore_color.rgb = CARD_BG
    c4.line.color.rgb = GOLD_ACCENT
    tf4 = c4.text_frame
    tf4.word_wrap = True

    p = tf4.paragraphs[0]
    p.text = "⚠️ CRITICAL VIVA DEFENSE PRINCIPLE"
    p.font.size = Pt(20)
    p.font.bold = True
    p.font.color.rgb = GOLD_ACCENT

    p = tf4.add_paragraph()
    p.text = "❌ WRONG CONCEPT: Storing large files directly on Ethereum Blockchain."
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = RGBColor(248, 113, 113)

    p = tf4.add_paragraph()
    p.text = "• Storing 1 GB of raw file data on Ethereum Mainnet would cost millions of dollars in gas fees and exhaust block gas limits.\n"
    p.font.size = Pt(13)
    p.font.color.rgb = TEXT_SLATE

    p = tf4.add_paragraph()
    p.text = "✔ CORRECT ARCHITECTURE: P2P File Storage + On-Chain State Coordination."
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = EMERALD_ACCENT

    items4 = [
        "P2P Network (IPFS) → Stores encrypted file data chunks across distributed hardware nodes.",
        "Ethereum Blockchain → Stores lightweight metadata: File CID, Owner Address, Storage Agreement, Provider Address, Price, Expiry, & Proof Verification Hashes.",
        "Smart Contract (NodeShareEscrow.sol) → Controls trustless escrow locking, SLA verification, and automated payouts.",
        "Industry Precedents → Filecoin and Storj explicitly separate heavy P2P data transfer from blockchain consensus coordination."
    ]
    for it in items4:
        p = tf4.add_paragraph()
        p.text = "  • " + it
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_WHITE

    # =========================================================================
    # SLIDE 5: IPFS (INTERPLANETARY FILE SYSTEM) DATA LAYER
    # =========================================================================
    slide5 = prs.slides.add_slide(blank_layout)
    apply_background(slide5)
    add_header(slide5, "IPFS Data Storage & Content Addressing")

    box5_l = slide5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(5.6), Inches(5.2))
    box5_l.fill.solid()
    box5_l.fill.fore_color.rgb = CARD_BG
    box5_l.line.color.rgb = CYAN_ACCENT
    tf = box5_l.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = "IPFS Content Addressing & Merkle DAG"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = CYAN_ACCENT

    pts5_l = [
        "Content-Addressed Storage: Files are identified by their cryptographic hash (CID e.g. QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco), not by location URLs.",
        "Merkle DAG (Directed Acyclic Graph): Large files are broken into 256KB chunks, hashed into a Merkle tree structure for cryptographically verifiable integrity.",
        "Deduplication: Identical file chunks generate identical hashes, reducing redundant network storage automatically."
    ]
    for pt in pts5_l:
        p = tf.add_paragraph()
        p.text = "• " + pt
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    box5_r = slide5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.6), Inches(5.7), Inches(5.2))
    box5_r.fill.solid()
    box5_r.fill.fore_color.rgb = CARD_BG
    box5_r.line.color.rgb = PURPLE_ACCENT
    tf = box5_r.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = "Distributed Hash Table (Kademlia DHT)"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = PURPLE_ACCENT

    pts5_r = [
        "Peer-to-Peer Routing: Nodes locate requested CIDs via Kademlia DHT without relying on centralized DNS or central servers.",
        "Resilient Chunk Distribution: File chunks are replicated across Asia-Pacific nodes (India, Japan, Singapore, South Korea, Australia).",
        "High Transfer Throughput: Multi-peer parallel chunk downloading accelerates retrieval speeds beyond single cloud servers."
    ]
    for pt in pts5_r:
        p = tf.add_paragraph()
        p.text = "• " + pt
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    # =========================================================================
    # SLIDE 6: ETHEREUM BLOCKCHAIN & SMART CONTRACT LAYER
    # =========================================================================
    slide6 = prs.slides.add_slide(blank_layout)
    apply_background(slide6)
    add_header(slide6, "Ethereum EVM Smart Contract Architecture (NodeShareEscrow.sol)")

    c6 = slide6.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(11.7), Inches(5.2))
    c6.fill.solid()
    c6.fill.fore_color.rgb = CARD_BG
    c6.line.color.rgb = PURPLE_ACCENT
    tf6 = c6.text_frame
    tf6.word_wrap = True

    p = tf6.paragraphs[0]
    p.text = "Solidity v0.8.20 Smart Contract Functions"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = PURPLE_ACCENT

    funcs = [
        ("createStorageAgreement(bytes32 agreementId, address host, string ipfsCID, bytes32 sha256Hash, uint256 duration)",
         "Locks client's ETH into escrow contract vault and registers file CID, file hash, duration, and provider EVM address on Ethereum blockchain."),
        ("submitPoStProof(bytes32 agreementId, bytes32 proofHash)",
         "Verifies host cryptographic Proof-of-Spacetime challenge response against on-chain SHA-256 hash. Upon successful match, automatically releases ETH payment to host."),
        ("rentComputeNodeETH(address payable nodeOwner, uint256 hours)",
         "Executes direct peer-to-peer Web3 hourly payments in ETH for GPU compute hardware rentals with zero intermediary platform hold.")
    ]

    for fname, fdesc in funcs:
        p = tf6.add_paragraph()
        p.text = "🔹 " + fname
        p.font.size = Pt(13)
        p.font.bold = True
        p.font.color.rgb = CYAN_ACCENT

        p2 = tf6.add_paragraph()
        p2.text = "    " + fdesc
        p2.font.size = Pt(12)
        p2.font.color.rgb = TEXT_SLATE

    # =========================================================================
    # SLIDE 7: STORAGE & COMPUTE HARDWARE MARKETPLACE MODEL
    # =========================================================================
    slide7 = prs.slides.add_slide(blank_layout)
    apply_background(slide7)
    add_header(slide7, "Decentralized Marketplace & Provider Business Logic")

    b7_l = slide7.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(5.6), Inches(5.2))
    b7_l.fill.solid()
    b7_l.fill.fore_color.rgb = CARD_BG
    b7_l.line.color.rgb = CYAN_ACCENT
    tf = b7_l.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = "Hardware Provider Onboarding"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = CYAN_ACCENT

    pts7_l = [
        "Storage Registration: Providers specify available capacity (e.g. 500 GB - 50 TB), location/region, NVMe speed, and price ($/GB/mo).",
        "Compute Node Listing: GPU/CPU hosts list hardware specs (NVIDIA H100 80GB, RTX 4090, AMD EPYC 9654), VRAM, TFLOPS, and hourly rate ($/hr).",
        "Automated Health Ticker: Nodes send heartbeat ping telemetry every 10 seconds to maintain SLA score."
    ]
    for pt in pts7_l:
        p = tf.add_paragraph()
        p.text = "• " + pt
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    b7_r = slide7.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.6), Inches(5.7), Inches(5.2))
    b7_r.fill.solid()
    b7_r.fill.fore_color.rgb = CARD_BG
    b7_r.line.color.rgb = EMERALD_ACCENT
    tf = b7_r.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = "Revenue Split & Economics"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = EMERALD_ACCENT

    pts7_r = [
        "95% Host Payout: 95% of escrow payment is transferred directly to provider EVM wallet upon successful PoSt verification.",
        "5% Protocol Network Fee: 5% is allocated to NodeShare treasury smart contract for network maintenance.",
        "Cost Arbitrage: Up to 82.5% cheaper than traditional cloud providers (AWS EC2 / S3)."
    ]
    for pt in pts7_r:
        p = tf.add_paragraph()
        p.text = "• " + pt
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    # =========================================================================
    # SLIDE 8: PROOF OF STORAGE - PoRep & PoSt
    # =========================================================================
    slide8 = prs.slides.add_slide(blank_layout)
    apply_background(slide8)
    add_header(slide8, "Cryptographic Proof of Storage (PoRep & PoSt)")

    box8_l = slide8.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(5.6), Inches(5.2))
    box8_l.fill.solid()
    box8_l.fill.fore_color.rgb = CARD_BG
    box8_l.line.color.rgb = GOLD_ACCENT
    tf = box8_l.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = "Proof of Replication (PoRep)"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = GOLD_ACCENT

    pts8_l = [
        "The Problem: How do we prove a provider created a unique physical copy of client data rather than sharing deduplicated copies?",
        "PoRep Mechanism: Provider encodes client data into a unique physical storage sector bound to provider's EVM public key.",
        "Cryptographic Proof: Generates a zero-knowledge commitment verifying unique physical replication before agreement activation."
    ]
    for pt in pts8_l:
        p = tf.add_paragraph()
        p.text = "• " + pt
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    box8_r = slide8.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.6), Inches(5.7), Inches(5.2))
    box8_r.fill.solid()
    box8_r.fill.fore_color.rgb = CARD_BG
    box8_r.line.color.rgb = PURPLE_ACCENT
    tf = box8_r.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = "Proof of Spacetime (PoSt)"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = PURPLE_ACCENT

    pts8_r = [
        "The Problem: What if host stores file on Day 1 but deletes it on Day 2?",
        "PoSt Mechanism: Provider continuously submits periodic cryptographic challenge responses verifying data remains intact over time.",
        "On-Chain Verification: Smart contract evaluates periodic proof hash. Valid proof triggers payout; missing proof triggers collateral slashing."
    ]
    for pt in pts8_r:
        p = tf.add_paragraph()
        p.text = "• " + pt
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    # =========================================================================
    # SLIDE 9: SIMPLIFIED PROOF-OF-STORAGE FOR NODESHARE PROTOTYPE
    # =========================================================================
    slide9 = prs.slides.add_slide(blank_layout)
    apply_background(slide9)
    add_header(slide9, "Simplified Prototype Proof-of-Storage Mechanism")

    c9 = slide9.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(11.7), Inches(5.2))
    c9.fill.solid()
    c9.fill.fore_color.rgb = CARD_BG
    c9.line.color.rgb = CYAN_ACCENT
    tf9 = c9.text_frame
    tf9.word_wrap = True

    p = tf9.paragraphs[0]
    p.text = "College Prototype Challenge-Response Flow"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = CYAN_ACCENT

    steps9 = [
        "1. File Ingestion & Hash Generation → Client computes SHA-256 hash of encrypted file (e.g. A82F91...7BC) during upload.",
        "2. Smart Contract Registration → Original SHA-256 hash is registered inside NodeShareEscrow.sol agreement struct.",
        "3. Periodic Telemetry Challenge → NodeShare network sends periodic challenges to storage provider node.",
        "4. Provider Proof Response → Storage node reads stored file sector and computes SHA-256 response hash.",
        "5. Smart Contract Match & Verification → Smart Contract compares Provider Response against On-Chain Original Hash:",
        "    • MATCH (Original Hash == Provider Hash) → Storage Verified → Smart Contract releases ETH payout to Host.",
        "    • MISMATCH / TIMEOUT → Storage Failed → Smart Contract executes refund to Client & logs penalty."
    ]

    for st in steps9:
        p = tf9.add_paragraph()
        p.text = st
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_WHITE if "MATCH" in st or "MISMATCH" in st else TEXT_SLATE

    # =========================================================================
    # SLIDE 10: CLIENT-SIDE ENCRYPTION & ZERO-KNOWLEDGE SECURITY
    # =========================================================================
    slide10 = prs.slides.add_slide(blank_layout)
    apply_background(slide10)
    add_header(slide10, "Client-Side Encryption & Zero-Knowledge Privacy")

    box10_l = slide10.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(5.6), Inches(5.2))
    box10_l.fill.solid()
    box10_l.fill.fore_color.rgb = CARD_BG
    box10_l.line.color.rgb = EMERALD_ACCENT
    tf = box10_l.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = "AES-256-GCM Client-Side Encryption"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = EMERALD_ACCENT

    pts10_l = [
        "Browser-Based Encryption: Files are encrypted locally in user browser using AES-256-GCM before leaving client device.",
        "Private Key Isolation: Encryption keys are derived from user Web3 wallet signature and never transmitted to server or nodes.",
        "Integrity Authentication: Galois/Counter Mode (GCM) provides authenticated encryption preventing ciphertext tampering."
    ]
    for pt in pts10_l:
        p = tf.add_paragraph()
        p.text = "• " + pt
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    box10_r = slide10.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.6), Inches(5.7), Inches(5.2))
    box10_r.fill.solid()
    box10_r.fill.fore_color.rgb = CARD_BG
    box10_r.line.color.rgb = PURPLE_ACCENT
    tf = box10_r.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = "Zero-Knowledge Provider Isolation"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = PURPLE_ACCENT

    pts10_r = [
        "Zero Host Visibility: Storage nodes only receive encrypted byte chunks (e.g., 8F92A7D1...); they cannot view plaintext content.",
        "No Central Key Storage: NodeShare platform servers have zero access to user encryption keys or unencrypted file data.",
        "Client Decryption: Only file owner holding private Web3 key can decrypt retrieved IPFS chunks."
    ]
    for pt in pts10_r:
        p = tf.add_paragraph()
        p.text = "• " + pt
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    # =========================================================================
    # SLIDE 11: ON-CHAIN ACCESS CONTROL & PERMISSIONS (ACL)
    # =========================================================================
    slide11 = prs.slides.add_slide(blank_layout)
    apply_background(slide11)
    add_header(slide11, "On-Chain Access Control Lists (ACL)")

    c11 = slide11.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(11.7), Inches(5.2))
    c11.fill.solid()
    c11.fill.fore_color.rgb = CARD_BG
    c11.line.color.rgb = PURPLE_ACCENT
    tf11 = c11.text_frame
    tf11.word_wrap = True

    p = tf11.paragraphs[0]
    p.text = "Decentralized Permission Management"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = PURPLE_ACCENT

    items11 = [
        "EVM Wallet Access Mapping → File access permissions are mapped on-chain to specific EVM wallet addresses (e.g. Owner: 0xABC... -> Granted: 0xXYZ...).",
        "Asymmetric Key Sharing → Owner encrypts file symmetric key using recipient's Public ECC Key; stores access grant hash on smart contract.",
        "Immutable Access Revocation → File owner can revoke sharing permissions on-chain instantaneously by updating contract ACL mappings.",
        "Zero Third-Party Authorization → Access verification is enforced cryptographically by smart contract logic, eliminating central OAuth servers."
    ]
    for it in items11:
        p = tf11.add_paragraph()
        p.text = "• " + it
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    # =========================================================================
    # SLIDE 12: FAULT TOLERANCE, ERASURE CODING & RESILIENCE
    # =========================================================================
    slide12 = prs.slides.add_slide(blank_layout)
    apply_background(slide12)
    add_header(slide12, "Fault Tolerance & Reed-Solomon Erasure Coding")

    box12_l = slide12.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(5.6), Inches(5.2))
    box12_l.fill.solid()
    box12_l.fill.fore_color.rgb = CARD_BG
    box12_l.line.color.rgb = CYAN_ACCENT
    tf = box12_l.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = "Reed-Solomon Erasure Coding"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = CYAN_ACCENT

    pts12_l = [
        "Data Chunking: Files are split into K data shards and M parity shards (e.g. 10 data + 20 parity shards = 30 total).",
        "Reconstruction Threshold: File can be 100% reconstructed from ANY 10 out of 30 shards.",
        "Efficiency vs Replication: Erasure coding provides 99.9999% durability at 1.5x storage overhead compared to 3x full replication."
    ]
    for pt in pts12_l:
        p = tf.add_paragraph()
        p.text = "• " + pt
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    box12_r = slide12.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.6), Inches(5.7), Inches(5.2))
    box12_r.fill.solid()
    box12_r.fill.fore_color.rgb = CARD_BG
    box12_r.line.color.rgb = GOLD_ACCENT
    tf = box12_r.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = "Automated Node Healing & SLA"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = GOLD_ACCENT

    pts12_r = [
        "Node Offline Scenario: If storage Provider B goes offline, file remains fully downloadable from active Providers A, C, and D.",
        "Automatic Repair Loop: When total available shards drop below safety threshold, network auto-generates replacement parity shards.",
        "Uptime SLA Monitoring: Telemetry engine tracks 30-day node uptime; nodes falling below 98% uptime lose escrow collateral."
    ]
    for pt in pts12_r:
        p = tf.add_paragraph()
        p.text = "• " + pt
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    # =========================================================================
    # SLIDE 13: REAL-WORLD TELEMETRY & DEPIN INTEGRATION
    # =========================================================================
    slide13 = prs.slides.add_slide(blank_layout)
    apply_background(slide13)
    add_header(slide13, "Real-World DePIN Telemetry & API Integration")

    c13 = slide13.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(11.7), Inches(5.2))
    c13.fill.solid()
    c13.fill.fore_color.rgb = CARD_BG
    c13.line.color.rgb = CYAN_ACCENT
    tf13 = c13.text_frame
    tf13.word_wrap = True

    p = tf13.paragraphs[0]
    p.text = "Live Real-World Data Streams & Asia-Pacific Mesh"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = CYAN_ACCENT

    items13 = [
        "CoinGecko Live Crypto API → Live REST stream for FIL ($3.85), ETH ($1,900.50), SOL ($145.20), BTC ($68,400), and USDC.",
        "Vast.ai Hardware Marketplace Feed → Live GPU offers (NVIDIA H100 80GB, A100 80GB, RTX 4090) with real TFLOPS & $/hr rates.",
        "Asia-Pacific Filecoin Node Mesh → 5 active regional storage nodes in India (Mumbai), Japan (Tokyo), Singapore, South Korea (Seoul), and Australia (Sydney).",
        "10-Second Telemetry Refresh Engine → Interactive telemetry charts auto-sync every 10 seconds across 4 time horizons (1 Week, 1 Month, 1 Year, 1 Decade)."
    ]
    for it in items13:
        p = tf13.add_paragraph()
        p.text = "• " + it
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    # =========================================================================
    # SLIDE 14: IMPLEMENTATION & TECH STACK
    # =========================================================================
    slide14 = prs.slides.add_slide(blank_layout)
    apply_background(slide14)
    add_header(slide14, "Implementation & Technology Stack")

    stack_cards = [
        ("Frontend UI", "React.js, Tailwind CSS, Lucide Icons, Glassmorphic UI Design, SVG Canvas Charting", CYAN_ACCENT),
        ("Backend Server", "Node.js, Express REST API, CORS Middleware, Axios Live Stream Fetcher", PURPLE_ACCENT),
        ("Blockchain & Web3", "Ethereum EVM (Solidity v0.8.20), Ethers.js, MetaMask Web3 Wallet Provider", EMERALD_ACCENT),
        ("Decentralized P2P", "IPFS HTTP Client, Filecoin Network Integration, SHA-256 Proof Generator", GOLD_ACCENT)
    ]

    for i, (title, desc, color) in enumerate(stack_cards):
        left_pos = Inches(0.8 + (i % 2) * 5.9)
        top_pos = Inches(1.6 + (i // 2) * 2.7)

        card = slide14.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left_pos, top_pos, Inches(5.6), Inches(2.4))
        card.fill.solid()
        card.fill.fore_color.rgb = CARD_BG
        card.line.color.rgb = color

        tf = card.text_frame
        tf.word_wrap = True

        p = tf.paragraphs[0]
        p.text = title
        p.font.size = Pt(16)
        p.font.bold = True
        p.font.color.rgb = color

        p2 = tf.add_paragraph()
        p2.text = desc
        p2.font.size = Pt(13)
        p2.font.color.rgb = TEXT_SLATE

    # =========================================================================
    # SLIDE 15: CONCLUSION & VIVA DEFENSE SUMMARY
    # =========================================================================
    slide15 = prs.slides.add_slide(blank_layout)
    apply_background(slide15)
    add_header(slide15, "Conclusion & Final Viva Summary")

    c15 = slide15.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.6), Inches(11.7), Inches(5.2))
    c15.fill.solid()
    c15.fill.fore_color.rgb = CARD_BG
    c15.line.color.rgb = EMERALD_ACCENT
    tf15 = c15.text_frame
    tf15.word_wrap = True

    p = tf15.paragraphs[0]
    p.text = "🎯 ONE-LINE VIVA DEFENSE SUMMARY"
    p.font.size = Pt(20)
    p.font.bold = True
    p.font.color.rgb = EMERALD_ACCENT

    p = tf15.add_paragraph()
    p.text = "\"NodeShare uses blockchain not as the heavy file storage medium, but as the trust, escrow, and incentive layer connecting users with decentralized P2P storage providers.\"\n"
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = CYAN_ACCENT

    points15 = [
        "Key Engineering Takeaway 1: IPFS/P2P protocol provides high-throughput content-addressed file distribution without central servers.",
        "Key Engineering Takeaway 2: Ethereum EVM Smart Contracts (NodeShareEscrow.sol) automate trustless payment escrow and host payouts.",
        "Key Engineering Takeaway 3: Cryptographic Proof-of-Spacetime (PoSt) enforces continuous hardware provider storage compliance.",
        "Future Roadmap: Mainnet smart contract deployment, ZK-SNARK zero-knowledge proof verification, and cross-chain bridges."
    ]

    for pt in points15:
        p = tf15.add_paragraph()
        p.text = "• " + pt
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_SLATE

    # Save Presentation
    output_filename = "NodeShare_Decentralized_Cloud_Faculty_Presentation.pptx"
    output_path = os.path.join("d:\\NodeShare Decentralized Cloud Computing Marketplace", output_filename)
    prs.save(output_path)
    print(f"Presentation saved successfully to: {output_path}")

    # Also save to backend directory for easy access
    backend_path = os.path.join(os.getcwd(), output_filename)
    prs.save(backend_path)
    print(f"Backup copy saved to: {backend_path}")

if __name__ == "__main__":
    create_nodeshare_presentation()
