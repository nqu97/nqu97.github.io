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
}
];
