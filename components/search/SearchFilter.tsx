"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSearch } from "@/app/src/context/SearchContext";
import {
  ItemsJSON,
  SpecificationsJSON,
} from "@/app/src/constants/insertbyInterface";

/* ------------------ DUMMY API RESPONSE ------------------ */

const dummyItems: ItemsJSON = [
  { "item_name": "Quantum Precision Oscilloscope", "make": "Tektronix Plus", "model": "QP-500", "category": "Electronics", "price": 4500, "quantity": 2, "currency": "USD", "project_name": "Project Alpha", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Industrial Hydraulic Press", "make": "IronWorks", "model": "HP-30T", "category": "Machinery", "price": 12500, "quantity": 1, "currency": "USD", "project_name": "Project Beta", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Ergonomic Mesh Task Chair", "make": "Steelcase Elite", "model": "V2-Flex", "category": "Furniture", "price": 850, "quantity": 15, "currency": "USD", "project_name": "Office Refresh", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "High-Density Server Rack", "make": "NetGear Pro", "model": "SR-42U", "category": "IT Infrastructure", "price": 2100, "quantity": 4, "currency": "USD", "project_name": "Data Center", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Heavy Duty Safety Boots", "make": "Caterpillar", "model": "Steel-Toe-X", "category": "Safety Gear", "price": 120, "quantity": 50, "currency": "USD", "project_name": "Project Gamma", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Laser Distance Measurer", "make": "Bosch Pro", "model": "GLM-150", "category": "Tools", "price": 250, "quantity": 12, "currency": "USD", "project_name": "Project Gamma", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "4K Ultra-Wide Monitor", "make": "LG Display", "model": "38WN95C", "category": "Electronics", "price": 1100, "quantity": 8, "currency": "USD", "project_name": "Office Refresh", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Industrial Air Compressor", "make": "DeWalt", "model": "DXCM20", "category": "Machinery", "price": 1800, "quantity": 3, "currency": "USD", "project_name": "Project Beta", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Wireless Access Point", "make": "Ubiquiti", "model": "U6-Pro", "category": "IT Infrastructure", "price": 199, "quantity": 20, "currency": "USD", "project_name": "Data Center", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Noise Cancelling Headset", "make": "Sony", "model": "WH-1000XM5", "category": "Electronics", "price": 350, "quantity": 10, "currency": "USD", "project_name": "Office Refresh", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Titanium Alloy Drill Bits", "make": "Milwaukee", "model": "Ti-Set-25", "category": "Tools", "price": 75, "quantity": 100, "currency": "USD", "project_name": "Project Gamma", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Thermal Imaging Camera", "make": "FLIR Systems", "model": "E8-XT", "category": "Electronics", "price": 2900, "quantity": 2, "currency": "USD", "project_name": "Project Alpha", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Smart Door Lock System", "make": "August Home", "model": "Gen-4", "category": "Hardware", "price": 230, "quantity": 30, "currency": "USD", "project_name": "Smart Build", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Modular Solar Panel", "make": "EcoFlow", "model": "SP-400W", "category": "Energy", "price": 900, "quantity": 40, "currency": "USD", "project_name": "Solar Farm", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Electric Pallet Jack", "make": "Toyota Material", "model": "EJ-200", "category": "Logistics", "price": 3200, "quantity": 5, "currency": "USD", "project_name": "Warehouse A", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Automatic Voltage Regulator", "make": "APC Schneider", "model": "AVR-5000", "category": "Electrical", "price": 450, "quantity": 10, "currency": "USD", "project_name": "Project Alpha", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Outdoor Security Camera", "make": "Arlo Pro", "model": "VMC-4", "category": "Electronics", "price": 299, "quantity": 25, "currency": "USD", "project_name": "Smart Build", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Fiber Optic Splicer", "make": "Fujikura", "model": "90S+", "category": "IT Infrastructure", "price": 7500, "quantity": 1, "currency": "USD", "project_name": "Data Center", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Concrete Mixer Truck", "make": "Mack Trucks", "model": "Granite-2025", "category": "Construction", "price": 145000, "quantity": 1, "currency": "USD", "project_name": "Project Gamma", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Acoustic Wall Panels", "make": "SoundFix", "model": "Hex-Acoustic", "category": "Furniture", "price": 150, "quantity": 100, "currency": "USD", "project_name": "Office Refresh", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Hydraulic Torque Wrench", "make": "Enerpac", "model": "S1500", "category": "Tools", "price": 1200, "quantity": 6, "currency": "USD", "project_name": "Project Beta", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Smart Thermostat", "make": "Nest Google", "model": "Learning-T3", "category": "Hardware", "price": 249, "quantity": 50, "currency": "USD", "project_name": "Smart Build", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Portable Power Station", "make": "Jackery", "model": "Explorer-2000", "category": "Energy", "price": 1600, "quantity": 4, "currency": "USD", "project_name": "Solar Farm", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Warehouse Barcode Scanner", "make": "Zebra", "model": "DS8178", "category": "Logistics", "price": 450, "quantity": 15, "currency": "USD", "project_name": "Warehouse A", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "LED High Bay Lights", "make": "Philips", "model": "CoreLine-25", "category": "Electrical", "price": 180, "quantity": 80, "currency": "USD", "project_name": "Warehouse A", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Steel Structural Beams", "make": "Tata Steel", "model": "I-Beam-S355", "category": "Construction", "price": 2500, "quantity": 20, "currency": "USD", "project_name": "Project Gamma", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Fire Suppression Cylinder", "make": "Kidde", "model": "FM-200", "category": "Safety Gear", "price": 1400, "quantity": 10, "currency": "USD", "project_name": "Data Center", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Drafting Height Desk", "make": "Fully Jarvis", "model": "Standing-D", "category": "Furniture", "price": 700, "quantity": 6, "currency": "USD", "project_name": "Office Refresh", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Variable Frequency Drive", "make": "Siemens", "model": "G120", "category": "Electrical", "price": 1100, "quantity": 5, "currency": "USD", "project_name": "Project Beta", "vendor_name": "Shyam", "date": "2025" },
  { "item_name": "Ultrasonic Leak Detector", "make": "UE Systems", "model": "Ultraprobe-3000", "category": "Tools", "price": 3200, "quantity": 2, "currency": "USD", "project_name": "Project Beta", "vendor_name": "Shyam", "date": "2025" }
];

const dummySpecifications: SpecificationsJSON = [
  // 1. Quantum Precision Oscilloscope
  {
    item_name: "Quantum Precision Oscilloscope",
    specification: "Advanced Signal Acquisition: This unit features a high-fidelity analog front end capable of processing signals up to 500MHz without significant attenuation. It utilizes a proprietary sampling algorithm that ensures jitter is kept to a minimum, allowing for precise timing measurements.\n\nThe system includes an integrated spectrum analyzer mode. This allows engineers to toggle between time-domain and frequency-domain views instantly, providing a holistic view of electrical noise and harmonic distortion within the circuit under test."
  },
  {
    item_name: "Quantum Precision Oscilloscope",
    specification: "Connectivity and Automation: Equipped with a 15-inch capacitive touch display, the interface supports multi-touch gestures for zooming and panning across long waveform captures. The interface is designed for rapid navigation, reducing setup time for complex triggers.\n\nConnectivity options include USB 3.0, Ethernet for remote monitoring, and HDMI out for large-scale presentations. The included software suite allows for automated testing protocols and data logging directly to cloud storage for collaborative analysis."
  },

  // 2. Industrial Hydraulic Press
  {
    item_name: "Industrial Hydraulic Press",
    specification: "Structural Frame Integrity: The HP-30T is constructed from heavy-gauge industrial steel, reinforced with lateral bracing to prevent frame deflection during high-pressure operations. The base is precision-machined to provide a perfectly level surface for die mounting.\n\nFurthermore, the frame is treated with a corrosion-resistant powder coating, ensuring longevity in harsh workshop environments. The ergonomic design places the control valves at chest height to minimize operator fatigue during repetitive cycles."
  },
  {
    item_name: "Industrial Hydraulic Press",
    specification: "Hydraulic Power System: The dual-stage hydraulic pump provides rapid ram advancement while automatically switching to high-pressure mode once resistance is met. This ensures efficient operation without sacrificing the 30-ton crushing force.\n\nSafety is prioritized through a two-hand control system, requiring the operator to keep both hands on the triggers to engage the ram. Integrated pressure relief valves prevent the system from exceeding its maximum rated capacity, protecting the machinery."
  },

  // 3. Ergonomic Mesh Task Chair
  {
    item_name: "Ergonomic Mesh Task Chair",
    specification: "Dynamic Lumbar Support: The V2-Flex features a dynamic lumbar system that automatically adjusts to the user's spine curvature as they shift positions. This proactive support helps maintain natural posture and reduces lower back strain during long workdays.\n\nUnlike traditional fixed supports, this mesh-based system provides breathable comfort. The tension can be fine-tuned via a side-mounted dial, allowing users of different body types to find their ideal level of firmness."
  },
  {
    item_name: "Ergonomic Mesh Task Chair",
    specification: "Premium Build Materials: The 4D armrests are adjustable in height, width, depth, and angle, catering to a wide variety of typing styles. This versatility ensures that the user's shoulders remain relaxed and elbows are supported at the correct angle.\n\nThe chair is upholstered in high-tensile strength elastomeric mesh, which promotes airflow and prevents heat buildup. The 5-star aluminum base is equipped with dual-wheel casters designed for both carpeted and hard floor surfaces."
  },

  // 4. High-Density Server Rack
  {
    item_name: "High-Density Server Rack",
    specification: "Thermal Management: Designed for data centers, this 42U rack features perforated front and rear doors that exceed 80% open area. This maximizes airflow to critical servers, preventing thermal throttling in high-density computing environments.\n\nIntegrated cable management channels allow for clean routing of power and data cables, reducing airflow blockages. The rack also supports side-mounted cooling fans for localized hotspots within the cabinet."
  },
  {
    item_name: "High-Density Server Rack",
    specification: "Security and Loading: The rack is built from reinforced cold-rolled steel, supporting a static load capacity of up to 3,000 lbs. Both doors are equipped with high-security swing-handle locks that can be integrated into electronic access control systems.\n\nAdjustable mounting rails include etched U-markings for easy equipment installation. The unit comes pre-installed with heavy-duty casters and leveling feet, allowing for easy placement and permanent stability once the rack is fully loaded."
  },

  // 5. Heavy Duty Safety Boots
  {
    item_name: "Heavy Duty Safety Boots",
    specification: "Protective Reinforcement: These boots feature a high-grade steel toe cap that meets international safety standards for impact and compression resistance. The upper is crafted from full-grain water-resistant leather, providing a barrier against chemicals and moisture.\n\nThe ankle support is reinforced with dual-density foam to prevent injuries on uneven terrain. A puncture-resistant steel midsole plate protects the wearer from sharp objects like nails or metal shards commonly found on construction sites."
  },
  {
    item_name: "Heavy Duty Safety Boots",
    specification: "Comfort and Grip: The outsole is engineered from a proprietary rubber compound that provides superior slip resistance on oil and wet surfaces. The lug pattern is self-cleaning, preventing mud build-up that can reduce traction.\n\nInside, an antimicrobial moisture-wicking lining helps keep feet dry and prevents odor. The shock-absorbing footbed reduces foot fatigue during long shifts on concrete floors, providing all-day comfort for industrial workers."
  },

  // 6. Laser Distance Measurer
  {
    item_name: "Laser Distance Measurer",
    specification: "Precision Measurement: Utilizing advanced laser diode technology, this device provides accuracy within 1/16th of an inch over a range of 150 feet. It features multiple measurement modes, including area, volume, and indirect Pythagoras calculations for vertical heights.\n\nThe built-in tilt sensor allows for angle measurement and leveling tasks. The backlit color display ensures that readings are clearly visible in low-light conditions or under direct sunlight on construction sites."
  },
  {
    item_name: "Laser Distance Measurer",
    specification: "Ruggedized Design: The device is rated IP65 for dust and water protection, allowing it to withstand the harsh conditions of an active job site. A rubberized over-mold casing protects the internal optics from drops and impacts.\n\nData can be synced via Bluetooth to a dedicated mobile app, allowing for the creation of floor plans in real-time. The internal memory stores up to 50 previous measurements for quick recall and verification during complex projects."
  },

  // 7. 4K Ultra-Wide Monitor
  {
    item_name: "4K Ultra-Wide Monitor",
    specification: "Visual Fidelity: This 38-inch curved display utilizes Nano IPS technology to deliver 98% DCI-P3 color gamut coverage. The 21:9 aspect ratio provides an expansive workspace, making it ideal for video editing and complex multitasking.\n\nWith HDR600 certification, the monitor offers deep blacks and vibrant highlights. The subtle 2300R curvature reduces eye strain by maintaining a consistent focal distance across the entire screen width."
  },
  {
    item_name: "4K Ultra-Wide Monitor",
    specification: "Productivity Ports: The monitor includes a Thunderbolt 3 port that supports 94W power delivery, allowing you to charge a laptop and transfer data through a single cable. This significantly reduces desk clutter and simplifies the workstation setup.\n\nA built-in KVM switch allows the user to control two different computers using a single keyboard and mouse. The stand is fully adjustable for height, tilt, and swivel, ensuring an ergonomic viewing angle for all users."
  },

  // 8. Industrial Air Compressor
  {
    item_name: "Industrial Air Compressor",
    specification: "Pressure Performance: This 20-gallon compressor features a heavy-duty induction motor that delivers 5.0 CFM at 90 PSI. The oil-lubricated pump is designed for high-cycle industrial use, offering longer life compared to oil-free alternatives.\n\nThe dual quick-connect couplers allow for the simultaneous use of two pneumatic tools, increasing efficiency in the shop. The large, easy-to-read gauges provide real-time monitoring of both tank and regulated output pressure."
  },
  {
    item_name: "Industrial Air Compressor",
    specification: "Mobility and Maintenance: Integrated 10-inch non-flat tires and a sturdy handle allow for easy transport across rugged job sites. The low-profile design ensures stability during transport and prevents tipping in the back of a service truck.\n\nMaintenance is simplified with an accessible ball valve drain at the bottom of the tank for quick moisture removal. The high-flow regulator ensures that even high-demand tools like impact wrenches receive consistent airflow for peak performance."
  },

  // 9. Wireless Access Point
  {
    item_name: "Wireless Access Point",
    specification: "High-Speed Throughput: Supporting the latest Wi-Fi 6 standard, this access point delivers an aggregate throughput of up to 5.3 Gbps across its 2.4 GHz and 5 GHz bands. It is optimized for high-density environments where dozens of devices are connected simultaneously.\n\nThe 4x4 MU-MIMO technology allows the unit to communicate with multiple clients at once, significantly reducing latency and increasing overall network efficiency during peak usage hours."
  },
  {
    item_name: "Wireless Access Point",
    specification: "Management and Power: The device is powered via PoE+ (Power over Ethernet), allowing for installation in locations where electrical outlets are not available. It integrates seamlessly into a centralized management controller for remote configuration.\n\nAdvanced security features include WPA3 encryption and guest network isolation. The sleek, low-profile design allows it to be mounted on walls or ceilings without disrupting the aesthetic of a modern office or commercial space."
  },

  // 10. Noise Cancelling Headset
  {
    item_name: "Noise Cancelling Headset",
    specification: "Acoustic Isolation: Featuring industry-leading active noise cancellation, these headphones use multiple microphones to block out wide-frequency ambient noise. The Integrated Processor V1 optimizes sound quality while reducing distortion in noisy environments.\n\nAn 'Ambient Sound' mode allows users to stay aware of their surroundings without removing the headset. The adaptive sound control learns the user's behavior and adjusts noise cancellation settings based on the environment."
  },
  {
    item_name: "Noise Cancelling Headset",
    specification: "Comfort and Battery: The soft-fit leather ear pads and lightweight headband ensure comfort during long-haul flights or full workdays. The pressure-relieving design distributes weight evenly to prevent hotspots around the ears.\n\nBattery life extends up to 30 hours on a single charge with ANC enabled. A quick 10-minute charge provides 5 hours of playback, ensuring the device is always ready. The headset also supports multipoint connection, allowing it to pair with two devices simultaneously."
  },

  // 11. Titanium Alloy Drill Bits
  {
    item_name: "Titanium Alloy Drill Bits",
    specification: "Heat Resistance: These bits are coated with Titanium Nitride (TiN), which significantly reduces friction and heat buildup during high-speed drilling. This coating extends the life of the cutting edge by up to six times compared to standard high-speed steel.\n\nThe 135-degree split point tip is designed to start on contact, preventing the bit from 'walking' across the material. This ensures precision when working on hard metals, stainless steel, or hardened plastics."
  },
  {
    item_name: "Titanium Alloy Drill Bits",
    specification: "Shank and Compatibility: The set features a 3-flat secure-grip shank that prevents the bit from slipping in the drill chuck under high torque. This is particularly useful when using heavy-duty cordless drills or stationary drill presses.\n\nThe tapered web design provides additional strength and durability, reducing the risk of bit breakage when drilling deep holes. The set includes a ruggedized index case for organized storage and easy size identification on the job site."
  },

  // 12. Thermal Imaging Camera
  {
    item_name: "Thermal Imaging Camera",
    specification: "Thermal Resolution: This high-resolution camera features a 320x240 infrared sensor that captures over 76,000 individual temperature pixels. MSX technology overlays visual detail onto thermal images, making it easy to identify specific components and labels.\n\nThe wide temperature range of -20°C to 550°C allows for use in both refrigeration and high-heat industrial applications. The 3.5-inch touchscreen provides an intuitive interface for adjusting color palettes and setting temperature alarms."
  },
  {
    item_name: "Thermal Imaging Camera",
    specification: "Diagnostic Reporting: Integrated Wi-Fi allows for immediate image transfer to mobile devices for professional reporting. This enables technicians to document heat leaks, electrical hotspots, or mechanical friction points and share them with clients instantly.\n\nThe device is built to withstand a 2-meter drop and features a protective lens shutter. The swappable Li-ion battery ensures that the camera remains operational throughout a full day of facility inspections and maintenance checks."
  },

  // 13. Smart Door Lock System
  {
    item_name: "Smart Door Lock System",
    specification: "Remote Access: This 4th-generation smart lock connects directly to Wi-Fi without the need for an external bridge. Users can lock and unlock their doors from anywhere using a smartphone, providing convenience for deliveries or guest access.\n\nThe app provides a detailed activity log, showing exactly who entered the building and at what time. It also supports auto-unlock, which uses geofencing to detect the user's arrival and unlock the door as they approach."
  },
  {
    item_name: "Smart Door Lock System",
    specification: "Security Protocols: The lock utilizes two-factor authentication and AES 128-bit encryption to ensure that the wireless signal cannot be intercepted. It also features a physical key override for emergency situations or battery failure.\n\nInstallation is designed to be completed in minutes using a standard screwdriver, as it fits over existing deadbolts. The system is compatible with major voice assistants, allowing for voice-activated locking and status checks as part of a smart building ecosystem."
  },

  // 14. Modular Solar Panel
  {
    item_name: "Modular Solar Panel",
    specification: "Energy Efficiency: Utilizing high-efficiency monocrystalline cells, this 400W panel achieves a conversion rate of over 23%. the surface is treated with an anti-reflective coating to maximize sunlight absorption even during early morning or late afternoon hours.\n\nThe panels are designed with a bypass diode system, which minimizes the impact of shading on overall output. This ensures that if one section of the panel is covered by a leaf or shadow, the rest of the cells continue to produce power efficiently."
  },
  {
    item_name: "Modular Solar Panel",
    specification: "Durability and Mounting: The panel is encased in a corrosion-resistant aluminum frame and protected by 3.2mm tempered glass. It is rated to withstand high wind loads of 2400Pa and heavy snow loads of up to 5400Pa, making it suitable for extreme climates.\n\nPre-drilled holes on the back of the frame allow for quick mounting on rooftops, ground racks, or tracking systems. The IP68-rated junction box ensures that the electrical connections remain waterproof and dust-tight for the 25-year expected lifespan of the product."
  },

  // 15. Electric Pallet Jack
  {
    item_name: "Electric Pallet Jack",
    specification: "Load Capacity and Maneuverability: This electric jack is rated for loads up to 4,500 lbs and features a compact chassis for navigating tight warehouse aisles. The AC drive motor provides smooth acceleration and regenerative braking for precise control.\n\nThe ergonomic tiller head includes crawl-speed buttons, allowing the operator to move the jack with the handle in a vertical position. This is essential for unloading trailers where space is extremely limited and every inch of turning radius matters."
  },
  {
    item_name: "Electric Pallet Jack",
    specification: "Battery and Maintenance: Powered by a 24V lithium-ion battery, the unit supports 'opportunity charging,' allowing it to be plugged in during breaks without damaging battery life. This eliminates the need for spare batteries and charging rooms.\n\nThe digital display provides real-time battery status and hour meter readings. Maintenance access is simplified through a removable cover, allowing technicians to inspect the drive motor and hydraulic pump without the need for specialized heavy lifting equipment."
  },

  // 16. Automatic Voltage Regulator
  {
    item_name: "Automatic Voltage Regulator",
    specification: "Voltage Stabilization: The AVR-5000 is designed to protect sensitive electronics from brownouts and over-voltages. It continuously monitors incoming power and automatically steps the voltage up or down to maintain a stable 120V or 230V output.\n\nThis process occurs without switching to battery power, which extends the life of connected UPS systems. The internal transformer is designed for silent operation, making it suitable for both office and home theater environments where noise is a concern."
  },
  {
    item_name: "Automatic Voltage Regulator",
    specification: "Surge Protection: In addition to voltage regulation, the unit includes industrial-grade surge suppression rated at 1500 Joules. This protects equipment from catastrophic damage caused by lightning strikes or utility grid switching.\n\nThree status LEDs provide clear information on power status, wiring faults, and regulation activity. The heavy-duty power cord and rugged steel housing ensure that the unit can withstand the electrical and physical demands of an industrial server room."
  },

  // 17. Outdoor Security Camera
  {
    item_name: "Outdoor Security Camera",
    specification: "Surveillance Quality: This camera captures 2K HDR video with a 160-degree wide-angle lens, ensuring no blind spots in your property coverage. It features color night vision, allowing you to identify the color of a vehicle or a person's clothing in complete darkness.\n\nThe integrated spotlight can be triggered by motion, acting as a deterrent to intruders. The two-way audio system features noise cancellation, allowing for clear communication with delivery drivers or visitors through the mobile app."
  },
  {
    item_name: "Outdoor Security Camera",
    specification: "Weather Resistance: Designed to operate in temperatures ranging from -20°C to 45°C, the IP65-rated housing protects the electronics from rain, snow, and dust. The wire-free design is powered by a long-lasting rechargeable battery, simplifying installation.\n\nSmart alerts use AI to distinguish between people, vehicles, and animals, reducing the number of false notifications. Video can be stored locally on an encrypted hub or uploaded to a secure cloud service for 24/7 monitoring and review."
  },

  // 18. Fiber Optic Splicer
  {
    item_name: "Fiber Optic Splicer",
    specification: "Alignment Precision: The 90S+ uses core-to-core alignment technology to ensure the lowest possible splice loss, typically less than 0.02dB. Dual cameras provide high-magnification views of the fiber core, and the automated wind protector speeds up the splicing cycle.\n\nThe unit features automated fiber identification, which adjusts the arc parameters based on the type of glass being spliced. This ensures consistent results even when working with fibers from different manufacturers or older installations."
  },
  {
    item_name: "Fiber Optic Splicer",
    specification: "Workflow Efficiency: The integrated heater for protection sleeves is designed for high-speed operation, reducing the total time per splice. The ruggedized transit case doubles as a workstation, providing an organized area for cleaving and stripping fibers.\n\nBluetooth connectivity allows the splicer to communicate with fiber cleavers, automatically rotating the blade when it becomes dull. The high-capacity battery supports up to 300 splice and heat cycles on a single charge, ideal for long days in the field."
  },

  // 19. Concrete Mixer Truck
  {
    item_name: "Concrete Mixer Truck",
    specification: "Drum and Mixing Power: This 10-cubic-yard mixer features a high-strength abrasion-resistant steel drum. The blade design ensures uniform mixing and rapid discharge, even for low-slump concrete mixes used in structural foundations.\n\nThe hydraulic drive system provides variable speed control for the drum, allowing for precise mixing during transport. An integrated wash-down system with a 150-gallon water tank makes it easy for the operator to clean the drum and chutes after every delivery."
  },
  {
    item_name: "Concrete Mixer Truck",
    specification: "Chassis and Drivetrain: Built on the Mack Granite chassis, this truck is powered by a 450hp engine designed for the high-torque demands of construction sites. The heavy-duty suspension is optimized for off-road stability when carrying full loads of wet concrete.\n\nThe cab features an ergonomic layout with intuitive controls for the mixer and discharge chutes. Advanced telematics provide real-time data on engine health, fuel consumption, and drum rotation, allowing for efficient fleet management and maintenance scheduling."
  },

  // 20. Acoustic Wall Panels
  {
    item_name: "Acoustic Wall Panels",
    specification: "Sound Absorption: These panels are manufactured from high-density polyester fiber with a Noise Reduction Coefficient (NRC) of 0.85. They are designed to absorb mid and high-frequency sound waves, reducing echo and reverberation in open-plan offices.\n\nThe hexagonal shape allows for modular configurations, enabling users to create visually striking patterns while addressing specific acoustic problem areas. The panels are also fire-rated Class A, ensuring they meet strict commercial building safety codes."
  },
  {
    item_name: "Acoustic Wall Panels",
    specification: "Eco-Friendly Installation: Made from 60% recycled materials, these panels are an environmentally conscious choice for modern office design. They are odorless and free from formaldehyde, ensuring that indoor air quality is not compromised during or after installation.\n\nThe panels can be easily mounted using heavy-duty adhesive strips or mechanical fasteners. Because they are lightweight, they can be installed on standard drywall without the need for additional structural reinforcement, making them ideal for quick office retrofits."
  },

  // 21. Hydraulic Torque Wrench
  {
    item_name: "Hydraulic Torque Wrench",
    specification: "Torque Accuracy: The S1500 provides precise torque output up to 1,500 ft-lbs with an accuracy of +/- 3%. Its low-profile design allows it to fit into tight spaces where traditional impact wrenches or manual torque bars cannot reach.\n\nThe 360-degree swivel manifold ensures that hydraulic hoses do not become tangled during operation. The square drive is made from high-strength alloy steel, preventing rounding and ensuring a secure fit on heavy-duty industrial bolts and nuts."
  },
  {
    item_name: "Hydraulic Torque Wrench",
    specification: "Operational Durability: Constructed from aircraft-grade aluminum and titanium, the tool is incredibly lightweight for its power output. This reduces operator fatigue during large-scale bolting projects in oil and gas or power generation facilities.\n\nThe reaction arm is adjustable and features a quick-release button for rapid repositioning. Internal components are lubricated for life and sealed against dust and moisture, ensuring reliable performance in the most demanding outdoor environments."
  },

  // 22. Smart Thermostat
  {
    item_name: "Smart Thermostat",
    specification: "Adaptive Learning: This thermostat learns your temperature preferences over time and creates a custom schedule to save energy. Within a week, it understands when you are home and when you are away, adjusting the HVAC system accordingly.\n\nEnergy History reports provide a breakdown of how much energy you used and why, helping you find ways to further reduce utility bills. The 'Early-On' feature calculates how long it takes to heat or cool your home, ensuring it's the right temperature when you wake up."
  },
  {
    item_name: "Smart Thermostat",
    specification: "System Compatibility: The Learning-T3 is compatible with 95% of 24V heating and cooling systems, including gas, electric, and radiant. It features a high-resolution display that lights up as you walk into the room, showing the current temperature and time.\n\nIntegrated humidity sensors can control humidifiers or dehumidifiers to maintain optimal comfort. It also monitors your furnace and AC, sending an alert to your phone if something seems wrong, such as a failing heater or a clogged air filter."
  },

  // 23. Portable Power Station
  {
    item_name: "Portable Power Station",
    specification: "Battery Capacity: With a 2160Wh capacity, this station can power heavy-duty appliances like refrigerators, electric grills, and coffee makers. It utilizes a Lithium Iron Phosphate (LiFePO4) battery core, which offers over 3,000 charge cycles to 80% capacity.\n\nThe pure sine wave inverter provides up to 2200W of continuous power (4400W surge), ensuring that sensitive electronics like laptops and medical devices run smoothly without interference or damage."
  },
  {
    item_name: "Portable Power Station",
    specification: "Recharging Options: The Explorer-2000 can be recharged from 0% to 100% in just 2 hours via a standard wall outlet. It also supports high-speed solar charging, allowing it to be fully replenished in 3-4 hours using compatible modular solar panels.\n\nA smart LCD display shows input/output wattage and remaining battery life. Multiple output ports, including AC outlets, USB-C PD, and a 12V car port, allow for the simultaneous charging of up to 7 devices during camping trips or emergency power outages."
  },

  // 24. Warehouse Barcode Scanner
  {
    item_name: "Warehouse Barcode Scanner",
    specification: "Scanning Performance: This industrial-grade scanner is capable of reading 1D and 2D barcodes from distances of up to 70 feet. It features a high-resolution sensor that can capture barcodes even if they are damaged, dirty, or under shrink wrap.\n\nThe 'PRZM' Intelligent Imaging technology ensures instant capture on the first trigger pull. An ultra-bright laser aimer makes it easy for workers to target barcodes on the highest shelves of a warehouse rack without climbing a ladder."
  },
  {
    item_name: "Warehouse Barcode Scanner",
    specification: "Rugged Reliability: Built to survive the warehouse floor, the DS8178 is rated to withstand multiple 8-foot drops to concrete and is IP67 sealed against water and dust. The tumble spec ensures it can handle the daily bumps of a fast-paced logistics environment.\n\nThe cordless design utilizes Bluetooth 4.0 for a range of up to 300 feet from the base station. The PowerPrecision+ battery provides over 50,000 scans on a single charge and includes health metrics to alert managers when a battery needs to be retired."
  },

  // 25. LED High Bay Lights
  {
    item_name: "LED High Bay Lights",
    specification: "Illumination Efficiency: These lights deliver 25,000 lumens while consuming only 180W, making them an ideal replacement for 400W metal halide fixtures. The 5000K daylight color temperature improves visibility and safety in warehouse environments.\n\nThe aluminum heatsink is designed for passive cooling, ensuring the LEDs maintain their brightness and color consistency over a 50,000-hour lifespan. The wide 120-degree beam angle provides uniform floor coverage, eliminating dark spots between aisles."
  },
  {
    item_name: "LED High Bay Lights",
    specification: "Installation and Control: The fixtures come with a pre-installed mounting hook and a 6-foot power cord for quick hanging installation. They are dimmable via a 0-10V signal, allowing for integration with motion sensors to save energy when areas are unoccupied.\n\nThe IP65 rating means these lights can be used in damp locations or areas subject to dust and debris. The frosted lens reduces glare, which is critical for operator comfort and safety when looking up at high-level racking."
  },

  // 26. Steel Structural Beams
  {
    item_name: "Steel Structural Beams",
    specification: "Load Bearing Specs: These S355 grade I-beams are designed for heavy structural applications in commercial buildings. The high yield strength ensures that the beams can support significant vertical loads while maintaining structural integrity over decades.\n\nThe beams are hot-rolled according to international standards, ensuring consistent grain structure and dimensional accuracy. This reliability is essential for architects and engineers when calculating the safety margins for large-scale construction projects."
  },
  {
    item_name: "Steel Structural Beams",
    specification: "Coating and Fabrication: Each beam is pre-coated with a red oxide primer to protect against surface rust during transport and on-site storage. The steel is easily weldable and can be cut or drilled using standard industrial metalworking tools.\n\nCustom lengths are available to minimize on-site waste and speed up the erection of the steel frame. The material is 100% recyclable, contributing to LEED certification and sustainable building practices in modern infrastructure developments."
  },

  // 27. Fire Suppression Cylinder
  {
    item_name: "Fire Suppression Cylinder",
    specification: "Extinguishing Agent: This cylinder is filled with FM-200, a clean agent gas that is safe for use in occupied spaces. It works by removing heat from the fire at a molecular level, extinguishing flames without leaving behind any residue or water damage.\n\nThis makes it the ideal choice for data centers, telecommunications rooms, and museums where water-based sprinklers would cause catastrophic damage to electronic equipment or priceless artifacts."
  },
  {
    item_name: "Fire Suppression Cylinder",
    specification: "System Integration: The cylinder features a high-flow discharge valve and a pressure gauge for easy visual inspection. It is designed to be connected to a centralized fire alarm control panel, which can trigger the release automatically upon smoke detection.\n\nThe cylinder is manufactured from high-strength steel and is DOT-certified for pressurized storage. Regular maintenance is simplified by the top-mounted discharge head, allowing for easy removal and testing of the firing mechanism without discharging the agent."
  },

  // 28. Drafting Height Desk
  {
    item_name: "Drafting Height Desk",
    specification: "Adjustable Height Range: This standing desk is specifically designed for architects and designers, offering a height range from 24 to 50 inches. The dual-motor lifting system provides smooth and quiet transitions even with a full load of drafting equipment.\n\nThe programmable controller allows users to save up to four height presets, making it easy to switch between sitting and standing throughout the day. The motor includes an anti-collision sensor that stops movement if it detects an obstacle like a chair or a filing cabinet."
  },
  {
    item_name: "Drafting Height Desk",
    specification: "Worksurface and Stability: The 60x30 inch worksurface is made from sustainable bamboo and features a beveled edge for wrist comfort. It provides ample space for large blueprints, multiple monitors, and traditional drafting tools.\n\nThe heavy-duty steel frame features a telescoping crossbar for maximum lateral stability. Unlike cheaper standing desks, this model does not wobble at its maximum height, ensuring that precision drawing and sketching are not interrupted by desk movement."
  },

  // 29. Variable Frequency Drive
  {
    item_name: "Variable Frequency Drive",
    specification: "Motor Control Precision: The G120 VFD provides precise control over motor speed and torque, significantly reducing energy consumption in fan and pump applications. It features an integrated safety function (STO) that ensures the motor cannot start unexpectedly.\n\nThe drive supports multiple communication protocols, including PROFINET and Modbus, allowing for seamless integration into industrial automation networks. The intuitive keypad and PC software make setup and commissioning fast and repeatable across multiple units."
  },
  {
    item_name: "Variable Frequency Drive",
    specification: "Environmental Protection: The electronics are coated to protect against moisture and corrosive gases, which is vital for use in chemical processing or wastewater treatment plants. A built-in braking chopper allows for rapid deceleration of high-inertia loads.\n\nThe modular design allows the power module to be replaced independently of the control unit, reducing downtime and spare parts costs. The VFD also includes comprehensive diagnostics that monitor motor temperature and load cycles to predict potential failures before they occur."
  },

  // 30. Ultrasonic Leak Detector
  {
    item_name: "Ultrasonic Leak Detector",
    specification: "Detection Technology: The Ultraprobe-3000 senses high-frequency sound waves generated by pressurized leaks and electrical discharge. It converts these ultrasonic signals into audible sounds that a technician can hear through noise-isolating headphones.\n\nThis technology allows for the detection of leaks in compressed air systems from a distance, even in noisy factory environments. The digital display shows decibel levels, allowing for the quantification of leak severity and the calculation of potential energy savings once repaired."
  },
  {
    item_name: "Ultrasonic Leak Detector",
    specification: "Versatile Applications: In addition to air leaks, the tool can be used for steam trap inspection, bearing health monitoring, and detecting electrical arcing in switchgear. The interchangeable probes allow for both air-borne and structure-borne sound detection.\n\nThe device is lightweight and designed for one-handed operation. It includes a data logging feature that allows technicians to record leak locations and details for inclusion in a comprehensive facility maintenance report."
  }
];

/* -------------------------------------------------------- */

export default function SearchFilter() {
  const router = useRouter();
  const { setItems, setSpecifications } = useSearch();

  const [filters, setFilters] = useState({
    item_name: "",
    year: "",
    project_name: "",
    make: "",
    model: "",
    category: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    // log input values (to be sent to backend later)
    console.log("Search Filters:", filters);
  
    // later this will be API response
    const result = await fetch('/api/insertData',{
      method:'GET'
    })
    // setItems(dummyItems);
    // setSpecifications(dummySpecifications);
    const data = await result.json()
    // const { itemsJSONOutput,specificationsJSONOutput}=data.data
    setItems(data.itemsJSONOutput)
    setSpecifications(data.specificationsJSONOutput)
  
    router.push("/search/result");
  };


  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-blue-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-3xl w-full">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          Search Products
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="item_name"
            placeholder="Item Name"
            value={filters.item_name}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="year"
            placeholder="Year"
            value={filters.year}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="project_name"
            placeholder="Project Name"
            value={filters.project_name}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="make"
            placeholder="Make"
            value={filters.make}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="model"
            placeholder="Model"
            value={filters.model}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            name="category"
            placeholder="Category"
            value={filters.category}
            onChange={handleChange}
            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
