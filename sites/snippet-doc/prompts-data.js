"use strict";
// Advanced prompt starters, grouped by area. The prompt text stays in English (it is meant to be sent to an AI); category names are translated.
const CATS = [
{
"id": "software",
"en": "Software & Application Development",
"sv": "Mjukvaru- och applikationsutveckling",
"ico": "💻",
"items": [
{
"t": "Design and prototype a complete mobile application for"
},
{
"t": "Build a full-stack web application that"
},
{
"t": "Create a cross-platform desktop application for"
},
{
"t": "Develop an interactive administration dashboard for"
},
{
"t": "Design a complete operating system interface for"
},
{
"t": "Create a browser extension that"
},
{
"t": "Build a SaaS platform for"
},
{
"t": "Develop a command-line utility that"
},
{
"t": "Design a scalable backend architecture for"
},
{
"t": "Create an API ecosystem that connects"
},
{
"t": "Build an interactive development environment for"
},
{
"t": "Develop a real-time monitoring system for"
}
]
},
{
"id": "ai",
"en": "Artificial Intelligence & Autonomous Systems",
"sv": "AI och autonoma system",
"ico": "🤖",
"items": [
{
"t": "Design an autonomous AI agent capable of"
},
{
"t": "Build a multi-agent AI ecosystem for"
},
{
"t": "Create an intelligent personal assistant that"
},
{
"t": "Design a custom language model for"
},
{
"t": "Develop an AI-powered research platform that"
},
{
"t": "Create a knowledge management system that"
},
{
"t": "Design a neural network architecture for"
},
{
"t": "Build an intelligent decision-support system for"
},
{
"t": "Develop a self-improving workflow that"
},
{
"t": "Create an AI orchestration platform for"
},
{
"t": "Design a human-in-the-loop automation system for"
},
{
"t": "Build an AI-powered simulation environment for"
}
]
},
{
"id": "cad",
"en": "3D Design, Engineering & Manufacturing",
"sv": "3D-design, teknik och tillverkning",
"ico": "⚙️",
"items": [
{
"t": "Model a functional 3D-printable object that"
},
{
"t": "Design a mechanical prototype for"
},
{
"t": "Create a parametric CAD model of"
},
{
"t": "Engineer a modular hardware system for"
},
{
"t": "Design a robotic mechanism capable of"
},
{
"t": "Create an exploded assembly diagram of"
},
{
"t": "Develop a functional electronic enclosure for"
},
{
"t": "Design a smart IoT device that"
},
{
"t": "Create a digital twin of"
},
{
"t": "Design a mechanical assembly with interchangeable components for"
},
{
"t": "Model a futuristic technology concept for"
},
{
"t": "Create a manufacturing blueprint for"
},
{
"t": "Simulate the mechanical behavior of"
}
]
},
{
"id": "ux",
"en": "UI, UX & Digital Experiences",
"sv": "UI, UX och digitala upplevelser",
"ico": "🎨",
"items": [
{
"t": "Design a complete interactive user experience for"
},
{
"t": "Wireframe an entire application ecosystem for"
},
{
"t": "Create high-fidelity UI mockups for"
},
{
"t": "Develop a comprehensive design system for"
},
{
"t": "Design an immersive digital experience for"
},
{
"t": "Create an interactive data visualization interface for"
},
{
"t": "Design a futuristic command center for"
},
{
"t": "Prototype a multi-screen control panel for"
},
{
"t": "Explore advanced color and typography combinations for"
},
{
"t": "Design an augmented reality interface for"
},
{
"t": "Create a responsive component library for"
},
{
"t": "Redesign an existing digital product to improve"
}
]
},
{
"id": "sec",
"en": "Cybersecurity & Digital Forensics",
"sv": "Cybersäkerhet och digital forensik",
"ico": "🛡️",
"items": [
{
"t": "Design a cybersecurity operations center for"
},
{
"t": "Build a defensive security monitoring platform for"
},
{
"t": "Create a digital forensic investigation framework for"
},
{
"t": "Design an automated threat detection system that"
},
{
"t": "Develop a fraud detection platform for"
},
{
"t": "Create an interactive threat intelligence dashboard for"
},
{
"t": "Design a secure network infrastructure for"
},
{
"t": "Model a zero-trust security architecture for"
},
{
"t": "Develop a security incident response workflow for"
},
{
"t": "Create a cybersecurity training simulator for"
},
{
"t": "Design an evidence management system for"
},
{
"t": "Build an automated security auditing platform for"
}
]
},
{
"id": "research",
"en": "Research, Science & Innovation",
"sv": "Forskning, vetenskap och innovation",
"ico": "🔬",
"items": [
{
"t": "Conduct an interdisciplinary research study on"
},
{
"t": "Develop a scientific hypothesis about"
},
{
"t": "Create a comprehensive research framework for"
},
{
"t": "Design an experiment to investigate"
},
{
"t": "Simulate a theoretical model of"
},
{
"t": "Explore emerging technological opportunities within"
},
{
"t": "Develop an innovation roadmap for"
},
{
"t": "Create a comparative technical analysis of"
},
{
"t": "Investigate alternative solutions to"
},
{
"t": "Model the long-term consequences of"
},
{
"t": "Develop a proof of concept for"
},
{
"t": "Combine multiple scientific disciplines to solve"
},
{
"t": "Identify unexplored research opportunities within"
}
]
},
{
"id": "viz",
"en": "Visualization & Simulation",
"sv": "Visualisering och simulering",
"ico": "📊",
"items": [
{
"t": "Create an interactive simulation of"
},
{
"t": "Visualize the internal architecture of"
},
{
"t": "Animate a complex mechanical process showing"
},
{
"t": "Create a three-dimensional representation of"
},
{
"t": "Design an interactive scientific visualization of"
},
{
"t": "Simulate the behavior of a distributed system under"
},
{
"t": "Create a dynamic network topology of"
},
{
"t": "Visualize relationships between multiple datasets involving"
},
{
"t": "Model a virtual environment where"
},
{
"t": "Create an interactive timeline of"
},
{
"t": "Design a real-time physics simulation for"
},
{
"t": "Generate a conceptual representation of"
}
]
},
{
"id": "docs",
"en": "Documents, Reports & Presentations",
"sv": "Dokument, rapporter och presentationer",
"ico": "📑",
"items": [
{
"t": "Write a comprehensive technical specification for"
},
{
"t": "Create an interactive research report on"
},
{
"t": "Develop a professional white paper about"
},
{
"t": "Produce a complete technical documentation suite for"
},
{
"t": "Create a strategic implementation roadmap for"
},
{
"t": "Design an executive presentation about"
},
{
"t": "Develop a technical training manual for"
},
{
"t": "Create a detailed feasibility study for"
},
{
"t": "Write a systematic literature review on"
},
{
"t": "Develop a comprehensive project proposal for"
},
{
"t": "Create an evidence-based investigation report on"
},
{
"t": "Produce a professional product portfolio for"
}
]
},
{
"id": "biz",
"en": "Business & Entrepreneurship",
"sv": "Affärer och entreprenörskap",
"ico": "💼",
"items": [
{
"t": "Develop a complete business ecosystem for"
},
{
"t": "Design an automated business model that"
},
{
"t": "Create a digital product strategy for"
},
{
"t": "Build a business intelligence platform for"
},
{
"t": "Develop a commercial prototype for"
},
{
"t": "Design a subscription-based service for"
},
{
"t": "Create a market research framework for"
},
{
"t": "Develop a scalable revenue model for"
},
{
"t": "Design an automated customer management system for"
},
{
"t": "Create a complete brand identity for"
},
{
"t": "Develop a product commercialization strategy for"
},
{
"t": "Design an interconnected ecosystem of digital services for"
}
]
},
{
"id": "infra",
"en": "Infrastructure & Automation",
"sv": "Infrastruktur och automation",
"ico": "🖧",
"items": [
{
"t": "Design a distributed computing infrastructure for"
},
{
"t": "Create an automated server management system for"
},
{
"t": "Build a centralized infrastructure control platform for"
},
{
"t": "Design a self-hosted cloud ecosystem for"
},
{
"t": "Develop an event-driven automation architecture for"
},
{
"t": "Create a distributed task orchestration system for"
},
{
"t": "Design a resilient disaster recovery infrastructure for"
},
{
"t": "Build an intelligent resource management system for"
},
{
"t": "Design an automated deployment pipeline for"
},
{
"t": "Create a hybrid cloud architecture for"
},
{
"t": "Develop a centralized observability platform for"
},
{
"t": "Design a fault-tolerant distributed system capable of"
}
]
},
{
"id": "creative",
"en": "Advanced Creative Engineering",
"sv": "Avancerad kreativ ingenjörskonst",
"ico": "💡",
"items": [
{
"t": "Invent a new technological solution to"
},
{
"t": "Transform an abstract idea into a functional prototype for"
},
{
"t": "Combine existing technologies into an entirely new system that"
},
{
"t": "Reimagine how an existing technology could be used to"
},
{
"t": "Reverse-engineer the conceptual architecture of"
},
{
"t": "Design a new communication protocol for"
},
{
"t": "Develop a modular technological framework for"
},
{
"t": "Create an experimental computing environment for"
},
{
"t": "Design a next-generation human-computer interaction system for"
},
{
"t": "Explore unconventional engineering approaches to"
},
{
"t": "Transform a theoretical concept into a practical implementation of"
},
{
"t": "Develop a new technological ecosystem from first principles for"
}
]
},
{
"id": "universal",
"en": "Universal Creation Prompts",
"sv": "Universella skapandeprompter",
"ico": "🌐",
"items": [
{
"t": "Imagine a system that",
"fn": {
"en": "Imagine",
"sv": "Föreställa"
}
},
{
"t": "Invent a solution that",
"fn": {
"en": "Invent",
"sv": "Uppfinna"
}
},
{
"t": "Research the possibilities of",
"fn": {
"en": "Explore",
"sv": "Utforska"
}
},
{
"t": "Conceptualize a technology that",
"fn": {
"en": "Conceptualize",
"sv": "Konceptualisera"
}
},
{
"t": "Design a system capable of",
"fn": {
"en": "Design",
"sv": "Designa"
}
},
{
"t": "Architect a solution for",
"fn": {
"en": "Structure",
"sv": "Strukturera"
}
},
{
"t": "Engineer a mechanism that",
"fn": {
"en": "Construct",
"sv": "Konstruera"
}
},
{
"t": "Prototype a functional version of",
"fn": {
"en": "Prototype",
"sv": "Prototypa"
}
},
{
"t": "Implement a solution that",
"fn": {
"en": "Implement",
"sv": "Implementera"
}
},
{
"t": "Simulate the behavior of",
"fn": {
"en": "Simulate",
"sv": "Simulera"
}
},
{
"t": "Visualize the structure of",
"fn": {
"en": "Visualize",
"sv": "Visualisera"
}
},
{
"t": "Analyze the limitations of",
"fn": {
"en": "Analyze",
"sv": "Analysera"
}
},
{
"t": "Experiment with alternative approaches to",
"fn": {
"en": "Experiment",
"sv": "Experimentera"
}
},
{
"t": "Combine multiple technologies to",
"fn": {
"en": "Combine",
"sv": "Kombinera"
}
},
{
"t": "Validate the functionality of",
"fn": {
"en": "Verify",
"sv": "Verifiera"
}
},
{
"t": "Optimize the performance of",
"fn": {
"en": "Optimize",
"sv": "Optimera"
}
},
{
"t": "Reconstruct the architecture of",
"fn": {
"en": "Reconstruct",
"sv": "Rekonstruera"
}
},
{
"t": "Automate the entire process of",
"fn": {
"en": "Automate",
"sv": "Automatisera"
}
},
{
"t": "Extend the capabilities of",
"fn": {
"en": "Extend",
"sv": "Vidareutveckla"
}
},
{
"t": "Transform an idea into",
"fn": {
"en": "Realize",
"sv": "Förverkliga"
}
}
]
},
{
"id": "computing",
"en": "Advanced Computing Systems",
"sv": "Avancerade datorsystem",
"ico": "🖥️",
"items": [
{
"t": "Design an experimental operating system that"
},
{
"t": "Create a custom programming language for"
},
{
"t": "Develop a compiler architecture for"
},
{
"t": "Build a virtual machine capable of"
},
{
"t": "Design a distributed supercomputing platform for"
},
{
"t": "Create a hardware abstraction layer for"
},
{
"t": "Develop a distributed filesystem that"
},
{
"t": "Design a custom database engine for"
},
{
"t": "Create a decentralized computing ecosystem that"
},
{
"t": "Develop an experimental computer architecture for"
},
{
"t": "Design a quantum computing simulator for"
},
{
"t": "Build a universal software compatibility layer for"
},
{
"t": "Create an adaptive computing environment that"
},
{
"t": "Design a new machine-to-machine communication protocol for"
},
{
"t": "Develop a programmable network infrastructure for"
}
]
},
{
"id": "ai2",
"en": "Advanced Artificial Intelligence",
"sv": "Avancerad artificiell intelligens",
"ico": "🧠",
"items": [
{
"t": "Design an artificial cognitive architecture that"
},
{
"t": "Create a hierarchical network of autonomous AI agents for"
},
{
"t": "Develop an AI-powered scientific discovery system that"
},
{
"t": "Build an artificial collective intelligence platform for"
},
{
"t": "Design a multi-model reasoning engine that"
},
{
"t": "Create an artificial memory architecture for"
},
{
"t": "Develop an autonomous software engineering laboratory that"
},
{
"t": "Build an AI experimentation environment for"
},
{
"t": "Design a continuous learning framework that"
},
{
"t": "Create an intelligent knowledge discovery engine for"
},
{
"t": "Develop an AI-powered invention generator that"
},
{
"t": "Design an automated hypothesis generation system for"
},
{
"t": "Build a synthetic data generation platform for"
},
{
"t": "Create a self-evaluating artificial intelligence system that"
},
{
"t": "Develop a multimodal intelligence architecture for"
},
{
"t": "Design a machine-readable knowledge representation language for"
}
]
},
{
"id": "robotics",
"en": "Robotics & Autonomous Machines",
"sv": "Robotik och autonoma maskiner",
"ico": "🦾",
"items": [
{
"t": "Design an autonomous robotic research laboratory for"
},
{
"t": "Create a modular robotic platform capable of"
},
{
"t": "Engineer an intelligent robotic arm for"
},
{
"t": "Design a swarm robotics coordination system that"
},
{
"t": "Develop an autonomous environmental monitoring robot for"
},
{
"t": "Create a robotic manufacturing workstation for"
},
{
"t": "Design an artificial vision system capable of"
},
{
"t": "Build a virtual robotics experimentation environment for"
},
{
"t": "Engineer an adaptive robotic gripping mechanism for"
},
{
"t": "Design a robotic maintenance system for"
},
{
"t": "Create an autonomous underwater exploration robot for"
},
{
"t": "Develop a human-machine collaboration system that"
},
{
"t": "Design a robotic digital twin that"
},
{
"t": "Create an automated physical prototyping workstation for"
}
]
},
{
"id": "print3d",
"en": "3D Printing & Digital Manufacturing",
"sv": "3D-utskrift och digital tillverkning",
"ico": "🖨️",
"items": [
{
"t": "Design a fully functional 3D-printable mechanical system that"
},
{
"t": "Create a parametric engineering model for"
},
{
"t": "Generate a modular machine assembly that"
},
{
"t": "Design a programmable fabrication system for"
},
{
"t": "Create a mechanically optimized structure capable of"
},
{
"t": "Develop a generative design algorithm for"
},
{
"t": "Design a multi-material manufacturing process for"
},
{
"t": "Create an interchangeable mechanical component ecosystem for"
},
{
"t": "Engineer a lightweight structural framework for"
},
{
"t": "Design a custom electronic circuit enclosure for"
},
{
"t": "Create a mechanical motion transmission system that"
},
{
"t": "Develop a computational manufacturing simulator for"
},
{
"t": "Design an automated quality inspection system for"
},
{
"t": "Create a topology-optimized engineering component for"
}
]
},
{
"id": "embedded",
"en": "Electronics & Embedded Systems",
"sv": "Elektronik och inbyggda system",
"ico": "🔌",
"items": [
{
"t": "Design a custom microcontroller-based system for"
},
{
"t": "Create a printed circuit board architecture for"
},
{
"t": "Develop an embedded operating environment for"
},
{
"t": "Engineer a programmable sensor network that"
},
{
"t": "Design a custom FPGA architecture for"
},
{
"t": "Create a hardware-based authentication device for"
},
{
"t": "Develop an intelligent edge computing device that"
},
{
"t": "Design a low-power communication system for"
},
{
"t": "Create a modular electronic experimentation platform for"
},
{
"t": "Develop a real-time embedded control system for"
},
{
"t": "Design a custom single-board computer concept for"
},
{
"t": "Create an automated electronic diagnostic platform for"
},
{
"t": "Engineer an intelligent environmental sensing device for"
},
{
"t": "Develop a software-defined instrumentation platform for"
}
]
},
{
"id": "sec2",
"en": "Cybersecurity & Digital Intelligence",
"sv": "Cybersäkerhet och digital underrättelse",
"ico": "🔐",
"items": [
{
"t": "Build an autonomous defensive cybersecurity laboratory for"
},
{
"t": "Design a distributed threat intelligence ecosystem that"
},
{
"t": "Create a digital forensic reconstruction platform for"
},
{
"t": "Develop a cybersecurity digital twin for"
},
{
"t": "Design an automated vulnerability research environment for authorized systems that"
},
{
"t": "Create a malware behavior analysis sandbox for"
},
{
"t": "Build an intelligent security event correlation engine that"
},
{
"t": "Develop a cryptographic verification framework for"
},
{
"t": "Design a privacy-preserving intelligence platform for"
},
{
"t": "Create a digital fraud investigation ecosystem that"
},
{
"t": "Build an automated evidence integrity verification system for"
},
{
"t": "Develop a behavioral anomaly detection engine that"
},
{
"t": "Design a network traffic intelligence platform for"
},
{
"t": "Create a cyber incident simulation environment for"
},
{
"t": "Develop a software supply chain security platform for"
},
{
"t": "Design a machine-readable cyber threat knowledge graph for"
}
]
},
{
"id": "science",
"en": "Scientific Research & Discovery",
"sv": "Vetenskaplig forskning och upptäckt",
"ico": "🧪",
"items": [
{
"t": "Design a computational scientific research laboratory for"
},
{
"t": "Create a virtual experimental environment to investigate"
},
{
"t": "Develop a mathematical discovery framework for"
},
{
"t": "Build an interactive particle physics simulator for"
},
{
"t": "Design a computational chemistry platform for"
},
{
"t": "Create a molecular interaction simulation of"
},
{
"t": "Develop an evolutionary simulation environment for"
},
{
"t": "Design a theoretical physics research framework for"
},
{
"t": "Create a scientific hypothesis validation platform for"
},
{
"t": "Build a multidisciplinary research intelligence system for"
},
{
"t": "Model complex natural phenomena involving"
},
{
"t": "Develop an automated scientific literature analysis engine for"
},
{
"t": "Create a reproducible computational research pipeline for"
},
{
"t": "Design a virtual laboratory capable of testing"
}
]
},
{
"id": "space",
"en": "Space, Astronomy & Future Technologies",
"sv": "Rymd, astronomi och framtidsteknik",
"ico": "🚀",
"items": [
{
"t": "Design a theoretical interplanetary transportation system for"
},
{
"t": "Create a realistic orbital mechanics simulation of"
},
{
"t": "Develop a conceptual spacecraft architecture for"
},
{
"t": "Design an autonomous space exploration system for"
},
{
"t": "Create a virtual model of a planetary ecosystem"
},
{
"t": "Simulate the evolution of a solar system containing"
},
{
"t": "Design a modular extraterrestrial research station for"
},
{
"t": "Create a computational model of gravitational interactions between"
},
{
"t": "Develop a satellite communication network architecture for"
},
{
"t": "Design a conceptual space manufacturing facility for"
},
{
"t": "Visualize the theoretical structure of higher-dimensional space"
},
{
"t": "Create an interactive universe simulation governed by"
},
{
"t": "Model hypothetical propulsion technologies using"
},
{
"t": "Develop a space resource exploration framework for"
}
]
},
{
"id": "worlds",
"en": "Virtual Worlds & Simulation Engines",
"sv": "Virtuella världar och simuleringsmotorer",
"ico": "🌍",
"items": [
{
"t": "Create a procedural universe generation engine that"
},
{
"t": "Design an artificial civilization simulator where"
},
{
"t": "Develop a realistic digital ecosystem governed by"
},
{
"t": "Create an interactive economic simulation of"
},
{
"t": "Build a virtual engineering laboratory for"
},
{
"t": "Design a persistent virtual world capable of"
},
{
"t": "Develop an artificial society simulation to investigate"
},
{
"t": "Create a physics-based destruction simulator for"
},
{
"t": "Design a complex systems simulation framework for"
},
{
"t": "Build a virtual city with autonomous simulated inhabitants that"
},
{
"t": "Create a multidimensional visualization engine for"
},
{
"t": "Develop a synthetic environment for training AI agents to"
},
{
"t": "Design a virtual history simulation exploring"
},
{
"t": "Create an interactive simulation of technological evolution"
}
]
},
{
"id": "math",
"en": "Mathematics & Computational Models",
"sv": "Matematik och beräkningsmodeller",
"ico": "➗",
"items": [
{
"t": "Develop a symbolic mathematics engine capable of"
},
{
"t": "Create an interactive mathematical visualization system for"
},
{
"t": "Design an automated theorem exploration framework for"
},
{
"t": "Build a computational optimization platform for"
},
{
"t": "Develop a mathematical modeling environment for"
},
{
"t": "Create a multidimensional geometry simulator for"
},
{
"t": "Design an experimental algorithm for solving"
},
{
"t": "Build a probabilistic reasoning engine that"
},
{
"t": "Develop a computational graph theory platform for"
},
{
"t": "Create a nonlinear dynamics simulator for"
},
{
"t": "Design a mathematical pattern discovery system for"
},
{
"t": "Develop a numerical analysis toolkit for"
},
{
"t": "Create an interactive fractal generation engine that"
}
]
},
{
"id": "knowledge",
"en": "Knowledge Engineering & Information Systems",
"sv": "Kunskapsteknik och informationssystem",
"ico": "📚",
"items": [
{
"t": "Design a universal knowledge representation system for"
},
{
"t": "Create a semantic search engine capable of"
},
{
"t": "Develop an interconnected knowledge graph for"
},
{
"t": "Build a decentralized information verification system that"
},
{
"t": "Design an evidence-based reasoning architecture for"
},
{
"t": "Create a machine-readable encyclopedia of"
},
{
"t": "Develop an information provenance tracking system for"
},
{
"t": "Build an intelligent research indexing engine that"
},
{
"t": "Design a cross-disciplinary knowledge discovery platform for"
},
{
"t": "Create a contradiction detection system for"
},
{
"t": "Develop a computational fact-checking framework for"
},
{
"t": "Design an automated information classification engine that"
},
{
"t": "Build an interactive knowledge exploration environment for"
}
]
},
{
"id": "net",
"en": "Internet & Network Technologies",
"sv": "Internet- och nätverksteknik",
"ico": "🌐",
"items": [
{
"t": "Design an experimental internet architecture for"
},
{
"t": "Create a decentralized communication protocol that"
},
{
"t": "Develop a distributed search engine infrastructure for"
},
{
"t": "Design a privacy-preserving network routing system for"
},
{
"t": "Build a peer-to-peer computing ecosystem that"
},
{
"t": "Create an intelligent DNS management platform for"
},
{
"t": "Develop a software-defined networking laboratory for"
},
{
"t": "Design a distributed internet measurement system for"
},
{
"t": "Create an autonomous network diagnostic platform that"
},
{
"t": "Build a real-time internet topology visualization engine for"
},
{
"t": "Develop a cryptographically verifiable communication system for"
},
{
"t": "Design a resilient communication infrastructure for"
},
{
"t": "Create an experimental transport protocol optimized for"
}
]
},
{
"id": "hci",
"en": "Human-Computer Interaction",
"sv": "Människa–datorinteraktion",
"ico": "🖐️",
"items": [
{
"t": "Design a next-generation human-computer interaction system for"
},
{
"t": "Create a multimodal computer control interface that"
},
{
"t": "Develop an intelligent accessibility platform for"
},
{
"t": "Design an augmented reality engineering workstation for"
},
{
"t": "Create a spatial computing environment for"
},
{
"t": "Build a gesture-controlled computing interface that"
},
{
"t": "Develop a context-aware digital workspace for"
},
{
"t": "Design an interactive holographic interface concept for"
},
{
"t": "Create an adaptive user interface that"
},
{
"t": "Develop a virtual command center for"
},
{
"t": "Design a conceptual non-invasive brain-computer interface for"
},
{
"t": "Create an intelligent personal knowledge workspace that"
}
]
},
{
"id": "autobiz",
"en": "Autonomous Business & Industrial Systems",
"sv": "Autonoma affärs- och industrisystem",
"ico": "🏭",
"items": [
{
"t": "Design an autonomous digital business ecosystem for"
},
{
"t": "Create an AI-powered product development laboratory that"
},
{
"t": "Develop a multi-agent business operations platform for"
},
{
"t": "Build an automated digital manufacturing marketplace for"
},
{
"t": "Design a technology commercialization engine that"
},
{
"t": "Create an autonomous market research system for"
},
{
"t": "Develop a predictive supply chain simulation platform for"
},
{
"t": "Design an intelligent industrial control architecture for"
},
{
"t": "Build a digital product generation ecosystem that"
},
{
"t": "Create a distributed resource management platform for"
},
{
"t": "Develop an automated technology feasibility assessment system for"
},
{
"t": "Design an AI-powered intellectual property research platform for"
},
{
"t": "Create a virtual business experimentation environment for"
}
]
},
{
"id": "invent",
"en": "Invention & Experimental Technology",
"sv": "Uppfinningar och experimentell teknik",
"ico": "🔭",
"items": [
{
"t": "Invent an entirely new technological framework for"
},
{
"t": "Design a machine that combines the principles of"
},
{
"t": "Create a new technological solution inspired by biological systems"
},
{
"t": "Develop an experimental alternative to existing"
},
{
"t": "Engineer a hybrid system combining software, hardware, and"
},
{
"t": "Design an unconventional computing mechanism using"
},
{
"t": "Create a new class of programmable physical objects that"
},
{
"t": "Develop a technology that transforms digital instructions into"
},
{
"t": "Invent a modular system that adapts to"
},
{
"t": "Explore the engineering possibilities of combining"
},
{
"t": "Create a functional prototype based on the theoretical principles of"
},
{
"t": "Design a technology ecosystem that bridges the gap between"
},
{
"t": "Develop an original engineering concept from first principles for"
},
{
"t": "Invent a new category of digital tools capable of"
}
]
},
{
"id": "meta",
"en": "Meta-Engineering: systems that create",
"sv": "Meta-engineering: system som själva skapar",
"ico": "♾️",
"items": [
{
"t": "Create a system that designs new software systems.",
"full": true
},
{
"t": "Create a system that generates new programming languages.",
"full": true
},
{
"t": "Create a system that generates functional 3D-printable designs.",
"full": true
},
{
"t": "Create a system that designs electronic circuits.",
"full": true
},
{
"t": "Create a system that discovers new algorithms.",
"full": true
},
{
"t": "Create a system that generates scientific hypotheses.",
"full": true
},
{
"t": "Create a system that automatically builds specialized AI agents.",
"full": true
},
{
"t": "Create a system that evaluates and improves other systems.",
"full": true
},
{
"t": "Create a system that discovers technological combinations.",
"full": true
},
{
"t": "Create a system that generates engineering prototypes.",
"full": true
},
{
"t": "Create a system that constructs interactive simulations.",
"full": true
},
{
"t": "Create a system that transforms research into functional prototypes.",
"full": true
},
{
"t": "Create a system that identifies unsolved technological problems.",
"full": true
},
{
"t": "Create a system that converts natural language into engineering specifications.",
"full": true
},
{
"t": "Create a system that generates and tests alternative architectures.",
"full": true
},
{
"t": "Create a system that coordinates multiple independent research laboratories.",
"full": true
},
{
"t": "Create a system that transforms abstract ideas into manufacturable products.",
"full": true
}
]
},
{
"id": "combine",
"en": "Combine several fields",
"sv": "Kombinera flera tekniska områden",
"ico": "🔗",
"items": [
{
"t": "Build an automated physical invention laboratory for",
"fn": {
"en": "AI + 3D Printing + Robotics",
"sv": "AI + 3D-utskrift + robotik"
}
},
{
"t": "Build a computational scientific discovery platform for",
"fn": {
"en": "AI + Mathematics + Physics",
"sv": "AI + matematik + fysik"
}
},
{
"t": "Build an intelligent hardware design workstation for",
"fn": {
"en": "AI + Electronics + CAD",
"sv": "AI + elektronik + CAD"
}
},
{
"t": "Build an automated digital investigation laboratory for",
"fn": {
"en": "AI + Cybersecurity + Digital Forensics",
"sv": "AI + cybersäkerhet + digital forensik"
}
},
{
"t": "Build an intelligent distributed computing infrastructure for",
"fn": {
"en": "AI + Networking + Distributed Computing",
"sv": "AI + nätverk + distribuerad databehandling"
}
},
{
"t": "Build a virtual engineering research laboratory for",
"fn": {
"en": "AI + Simulation + Engineering",
"sv": "AI + simulering + teknik"
}
},
{
"t": "Build a scientific knowledge discovery engine for",
"fn": {
"en": "AI + Knowledge Graphs + Search Engines",
"sv": "AI + kunskapsgrafer + sökmotorer"
}
},
{
"t": "Build an autonomous environmental monitoring system for",
"fn": {
"en": "AI + Sensors + Edge Computing",
"sv": "AI + sensorer + edge computing"
}
},
{
"t": "Build an artificial economic simulation laboratory for",
"fn": {
"en": "AI + Economics + Multi-Agent Systems",
"sv": "AI + ekonomi + multiagentsystem"
}
},
{
"t": "Build a natural language manufacturing platform for",
"fn": {
"en": "AI + CAD + Manufacturing",
"sv": "AI + CAD + tillverkning"
}
},
{
"t": "Build an intelligent robotic experimentation laboratory for",
"fn": {
"en": "AI + Robotics + Computer Vision",
"sv": "AI + robotik + datorseende"
}
},
{
"t": "Build a verified software engineering platform for",
"fn": {
"en": "AI + Formal Verification + Programming",
"sv": "AI + formell verifiering + programmering"
}
}
]
}
];
