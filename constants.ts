
import { PatentFamily } from './types';

export const MOCK_FAMILIES: PatentFamily[] = [
  {
    id: 'fam-001',
    name: 'Quantum Communication Encryption',
    patents: [
      { id: 'pat-001', title: 'Method for Secure Quantum Key Distribution', applicationNumber: 'US20230001A1', countryCode: 'US', status: 'Granted', filingDate: '2023-01-15', publicationDate: '2024-07-20', abstract: 'A method for establishing a secure key between two parties using the principles of quantum mechanics, ensuring that any eavesdropping attempt would be detected.', inventors: ['Alice Smith', 'Bob Johnson'], applicant: 'Quantum Secure, Inc.', documents: [{ name: 'Specification Document', url: '#' }, { name: 'Prior Art References', url: '#' }] },
      { id: 'pat-002', title: 'System for Entanglement-Based Cryptography', applicationNumber: 'EP20230002B1', countryCode: 'EP', status: 'Pending', filingDate: '2023-02-20', publicationDate: '2024-08-25', abstract: 'A cryptographic system utilizing entangled quantum particles to create unbreakable encryption keys for secure communication channels.', inventors: ['Charles Brown'], applicant: 'Quantum Secure, Inc.' },
      { id: 'pat-003', title: 'Quantum Repeater for Long-Distance Communication', applicationNumber: 'JP20230003A', countryCode: 'JP', status: 'Pending', filingDate: '2023-03-10', publicationDate: '2024-09-15', abstract: 'A device that extends the range of quantum communication by overcoming signal loss, enabling secure communication over global distances.', inventors: ['David Green', 'Emily White'], applicant: 'Nippon Quantum Labs' },
    ],
  },
  {
    id: 'fam-002',
    name: 'AI-Powered Drug Discovery Platform',
    patents: [
      { id: 'pat-004', title: 'Machine Learning Model for Predicting Protein Folding', applicationNumber: 'US20220004A1', countryCode: 'US', status: 'Granted', filingDate: '2022-05-12', publicationDate: '2023-11-18', abstract: 'A deep learning model that accurately predicts the three-dimensional structure of proteins from their amino acid sequence, accelerating drug design.', inventors: ['Frank Black', 'Grace Blue'], applicant: 'BioInnovate LLC' },
      { id: 'pat-005', title: 'Generative Adversarial Network for Molecular Design', applicationNumber: 'CN20220005B', countryCode: 'CN', status: 'Granted', filingDate: '2022-06-01', publicationDate: '2023-12-05', abstract: 'Utilizing a GAN to generate novel molecular structures with desired therapeutic properties, significantly speeding up the initial phase of drug discovery.', inventors: ['Heidi Yellow'], applicant: 'PharmaTech China' },
      { id: 'pat-006', title: 'Automated Synthesis Process for AI-Designed Molecules', applicationNumber: 'WO20230006A1', countryCode: 'WO', status: 'Pending', filingDate: '2023-04-05', publicationDate: '2024-10-10', abstract: 'An automated robotic system for the chemical synthesis of molecules designed by artificial intelligence, bridging the gap between digital design and physical reality.', inventors: ['Ivan Orange', 'Judy Purple'], applicant: 'Global Pharmaceutics' },
    ],
  },
  {
    id: 'fam-003',
    name: 'Biodegradable Polymer Compositions',
    patents: [
      { id: 'pat-007', title: 'Starch-Based Bioplastic with Enhanced Durability', applicationNumber: 'DE20210007C1', countryCode: 'DE', status: 'Granted', filingDate: '2021-11-25', publicationDate: '2023-05-30', abstract: 'A novel bioplastic composition derived from corn starch with additives that enhance its tensile strength and heat resistance, making it suitable for durable goods.', inventors: ['Karl Schmidt'], applicant: 'EcoPlast GmbH' },
      { id: 'pat-008', title: 'Method for Manufacturing Self-Decomposing Packaging', applicationNumber: 'US20210008A1', countryCode: 'US', status: 'Abandoned', filingDate: '2021-12-30', publicationDate: '2023-07-04', abstract: 'A manufacturing process for creating packaging materials that completely biodegrade within a specified timeframe when exposed to environmental conditions.', inventors: ['Laura Miller', 'Mike Wilson'], applicant: 'GreenPack Solutions' },
    ],
  },
    {
    id: 'fam-004',
    name: 'Advanced Battery Technology',
    patents: [
      { id: 'pat-009', title: 'Solid-State Lithium-Ion Battery with Graphene Cathode', applicationNumber: 'KR20240009A', countryCode: 'KR', status: 'Pending', filingDate: '2024-01-20', publicationDate: '2025-07-25', abstract: 'A solid-state battery design that replaces the liquid electrolyte with a solid polymer and uses a graphene-based cathode for higher energy density and improved safety.', inventors: ['Nancy Davis', 'Olivia Harris'], applicant: 'Seoul Power Systems' },
      { id: 'pat-010', title: 'Fast-Charging Silicon Anode for Electric Vehicles', applicationNumber: 'US20240010A1', countryCode: 'US', status: 'Pending', filingDate: '2024-02-18', publicationDate: '2025-08-22', abstract: 'A nanostructured silicon anode that allows for extremely fast charging of electric vehicle batteries without significant degradation over the battery\'s lifespan.', inventors: ['Peter Martinez'], applicant: 'Future Motors Corp.' },
      { id: 'pat-011', title: 'Thermal Management System for Battery Packs', applicationNumber: 'EP20230011B1', countryCode: 'EP', status: 'Granted', filingDate: '2023-07-22', publicationDate: '2025-01-28', abstract: 'An innovative liquid cooling system that efficiently manages heat in large battery packs, preventing overheating and extending battery life and performance.', inventors: ['Quinn Taylor', 'Rachel Garcia'], applicant: 'EuroAuto Tech' },
      { id: 'pat-012', title: 'Recycling Process for Lithium-Ion Batteries', applicationNumber: 'CN20230012B', countryCode: 'CN', status: 'Pending', filingDate: '2023-09-03', publicationDate: '2025-03-09', abstract: 'A hydrometallurgical process for efficiently recovering valuable materials like lithium, cobalt, and nickel from used lithium-ion batteries with minimal environmental impact.', inventors: ['Steve Rodriguez'], applicant: 'China Recycle Energy' },
    ],
  },
  {
    id: 'fam-005',
    name: 'Personalized Medicine Delivery Systems',
    patents: [
      { id: 'pat-013', title: 'Smart Pill with Ingestible Sensor', applicationNumber: 'US20220013A1', countryCode: 'US', status: 'Granted', filingDate: '2022-08-14', publicationDate: '2024-02-18', abstract: 'An ingestible capsule equipped with a sensor that monitors physiological parameters and releases medication based on real-time data, allowing for personalized treatment.', inventors: ['Tina Lewis', 'Ulysses Clark'], applicant: 'Med-Metrics' },
      { id: 'pat-014', title: 'Targeted Nanoparticle Drug Carrier', applicationNumber: 'JP20220014A', countryCode: 'JP', status: 'Granted', filingDate: '2022-09-05', publicationDate: '2024-03-11', abstract: 'Biocompatible nanoparticles designed to carry a therapeutic payload directly to cancerous cells, minimizing side effects on healthy tissue.', inventors: ['Victor Hall', 'Wendy Adams'], applicant: 'Tokyo NanoHealth' },
    ],
  },
  {
    id: 'fam-006',
    name: 'Vertical Farming Automation',
    patents: [
      { id: 'pat-015', title: 'Robotic System for Harvesting Leafy Greens', applicationNumber: 'WO20230015A1', countryCode: 'WO', status: 'Pending', filingDate: '2023-05-19', publicationDate: '2024-11-23', abstract: 'An autonomous robotic arm with machine vision capabilities to identify and gently harvest mature leafy greens in a vertical farming environment.', inventors: ['Xander Baker'], applicant: 'AgriFuture Global' },
      // FIX: Corrected typo `application-Number` to `applicationNumber` to match the Patent interface.
      { id: 'pat-016', title: 'LED Lighting Spectrum for Optimal Plant Growth', applicationNumber: 'US20230016A1', countryCode: 'US', status: 'Granted', filingDate: '2023-06-21', publicationDate: '2024-12-25', abstract: 'A system for dynamically adjusting the spectrum of LED lighting to match the specific growth phase of various plants, maximizing yield and nutritional content.', inventors: ['Yara Carter', 'Zane Evans'], applicant: 'GrowLight Systems' },
      { id: 'pat-017', title: 'Automated Nutrient Delivery System', applicationNumber: 'DE20220017C1', countryCode: 'DE', status: 'Abandoned', filingDate: '2022-10-11', publicationDate: '2024-04-16', abstract: 'A closed-loop hydroponic system that continuously monitors nutrient levels and pH, automatically dispensing precise amounts to ensure optimal plant health.', inventors: ['Aaron Fisher'], applicant: 'HydroTechnik DE' },
    ],
  },
];