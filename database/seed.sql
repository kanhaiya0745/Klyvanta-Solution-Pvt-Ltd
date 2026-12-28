-- Klyvanta Solution Pvt Ltd - Idempotent Seed Data
-- Every record below is taken strictly from https://klyvantasolutionpvtltd.com/

USE klyvanta_hvac;

INSERT INTO company_profile (
  id, name, legal_name, tagline, motto, registration_note, cin, gstin, pan, tan,
  hero_heading, hero_subheading,
  about_heading, about_paragraph_1, about_paragraph_2,
  footer_summary, address, email, working_hours, whatsapp_url
) VALUES (
  1,
  'Klyvanta Solution Pvt Ltd',
  'Klyvanta Solution Private Limited',
  'Complete AC & HVAC Solutions',
  'Innovating Today, Empowering Tomorrow.',
  'Registered company (MCA approved)',
  'U43229HR2026PTC152825',
  '06AANCK4103G1ZR',
  'AANCK4103G',
  'RTKK14957F',
  'Complete cooling solutions, designed and installed right.',
  'From a single split AC to VRF and chiller plants, Klyvanta Solution handles design, supply, installation, electrical work and after-sales service under one roof.',
  'Comfort engineered by people who care about the details',
  'Klyvanta Solution Pvt Ltd is a registered company (MCA approved) that provides air conditioning and electrical services for homes, offices, shops and industries.',
  'We started with a simple idea: a cooling system should be planned properly, installed neatly and supported long after the job is done. Our team studies your space, recommends the right capacity and brand, and takes care of everything from ducting and piping to wiring and commissioning.',
  'Klyvanta Solution Pvt Ltd designs, supplies, installs and maintains air conditioning and electrical systems for homes, offices and industries. Our team focuses on right-sized systems, neat workmanship and dependable after-sales support.',
  'Registered Office: F3/B/7 SDV Lakkarpur, Gurukul Indraprashtha, Faridabad Haryana - 121003',
  'klyvantasolutionpvtltd@gmail.com',
  'Mon - Sat, 9:00 AM - 7:00 PM',
  'https://wa.me/918882527986?text=Hi%20Klyvanta%2C%20I%20need%20an%20AC%20%2F%20HVAC%20quote.'
) ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  legal_name = VALUES(legal_name),
  tagline = VALUES(tagline),
  motto = VALUES(motto),
  registration_note = VALUES(registration_note),
  cin = VALUES(cin),
  gstin = VALUES(gstin),
  pan = VALUES(pan),
  tan = VALUES(tan),
  hero_heading = VALUES(hero_heading),
  hero_subheading = VALUES(hero_subheading),
  about_heading = VALUES(about_heading),
  about_paragraph_1 = VALUES(about_paragraph_1),
  about_paragraph_2 = VALUES(about_paragraph_2),
  footer_summary = VALUES(footer_summary),
  address = VALUES(address),
  email = VALUES(email),
  working_hours = VALUES(working_hours),
  whatsapp_url = VALUES(whatsapp_url);

INSERT INTO company_phones (display_number, tel_href, is_primary, sort_order) VALUES
  ('+91 88825 27986', 'tel:+918882527986', TRUE, 1),
  ('+91 99909 65184', 'tel:+919990965184', FALSE, 2),
  ('+91 95604 04881', 'tel:+919560404881', FALSE, 3)
ON DUPLICATE KEY UPDATE
  display_number = VALUES(display_number),
  is_primary = VALUES(is_primary),
  sort_order = VALUES(sort_order);

INSERT INTO company_pillars (slug, title, description, sort_order) VALUES
  ('mission', 'Our mission', 'Deliver efficient, reliable and economical HVAC and electrical solutions with honest advice and clean workmanship.', 1),
  ('approach', 'Our approach', 'Right-sized systems, certified technicians, transparent pricing and quick response when you need us.', 2),
  ('promise', 'Our promise', 'We stand behind every installation with proper commissioning, warranty support and maintenance plans.', 3)
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  description = VALUES(description),
  sort_order = VALUES(sort_order);

INSERT INTO services (slug, title, category, short_description, icon_name, image_url, featured_on_home, inquiry_option, sort_order) VALUES
  ('mes-services', 'MES Services', 'Government & Institutional', 'Delivering MES Services for the last 6 years, covering air conditioning, HVAC and electrical works.', 'ShieldCheck', '/images/hvac/mes-services.jpg', TRUE, 'MES Services', 1),
  ('gem-portal-services', 'GeM Portal Services', 'Government & Institutional', 'Working on the GeM Portal for the last 5 years, delivering air conditioning, HVAC and electrical solutions.', 'BadgeCheck', '/images/hvac/gem-portal.jpg', TRUE, 'GeM Portal Services', 2),
  ('split-window-ac', 'Split and window AC', 'Cooling & Heating', 'Supply, installation and relocation of split, window, cassette and tower ACs for homes and offices.', 'Snowflake', '/images/hvac/split-ac-room.jpg', TRUE, 'Split / window AC', 3),
  ('ductable-ac', 'Ductable AC', 'Cooling & Heating', 'Concealed ducted cooling with neat ceiling finish and even air distribution.', 'Building2', '/images/hvac/ductable-ceiling.jpg', TRUE, 'Ductable AC', 4),
  ('vrf-vrv-systems', 'VRF / VRV systems', 'Cooling & Heating', 'One outdoor unit serving many indoor units. Efficient and flexible for buildings.', 'Fan', '/images/hvac/hero-vrf-rooftop.jpg', TRUE, 'VRF / VRV system', 5),
  ('chillers-and-plants', 'Chillers and plants', 'Cooling & Heating', 'Air-cooled and water-cooled chiller systems for commercial and industrial loads.', 'Factory', '/images/hvac/chiller-plant.jpg', TRUE, 'Chiller', 6),
  ('ventilation-fresh-air', 'Ventilation and fresh air', 'Air Quality & Cold Chain', 'Basement, kitchen and exhaust ventilation for healthy, safe indoor air.', 'Wind', '/images/hvac/hero-commercial.jpg', TRUE, 'Other', 7),
  ('air-purifiers-clean-rooms', 'Air purifiers and clean rooms', 'Air Quality & Cold Chain', 'Improve indoor air quality with duct-mounted purification and clean-air rooms.', 'ShieldCheck', '/images/hvac/ductable-ceiling.jpg', TRUE, 'Other', 8),
  ('cold-storage', 'Cold storage', 'Air Quality & Cold Chain', 'Design and installation of cold rooms and deep-freeze systems.', 'ThermometerSnowflake', '/images/hvac/cold-storage.jpg', FALSE, 'Other', 9),
  ('electrical-work', 'Electrical work', 'Electrical & Maintenance', 'Wiring, panels, power supply for AC loads and complete electrical installation.', 'Zap', '/images/hvac/electrical-work.jpg', FALSE, 'Electrical work', 10),
  ('amc-and-repair', 'AMC and repair', 'Electrical & Maintenance', 'Annual maintenance, gas refilling, breakdown repair and spare parts support.', 'Wrench', '/images/hvac/amc-repair.jpg', FALSE, 'AMC / maintenance', 11)
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  category = VALUES(category),
  short_description = VALUES(short_description),
  icon_name = VALUES(icon_name),
  image_url = VALUES(image_url),
  featured_on_home = VALUES(featured_on_home),
  inquiry_option = VALUES(inquiry_option),
  sort_order = VALUES(sort_order);

INSERT INTO service_catalog_items (group_name, label, sort_order) VALUES
  ('footer_service', 'MES Services (Last 6 Years)', 1),
  ('footer_service', 'GeM Portal Services (Last 5 Years)', 2),
  ('footer_service', 'Design, Supply & Installation of Residential and Commercial AC', 3),
  ('footer_service', 'VRV/VRF Air Conditioning Services', 4),
  ('footer_service', 'Ductable & Split AC Installation', 5),
  ('footer_service', 'Chiller Installation & Plant Rooms', 6),
  ('footer_service', 'Basement & Kitchen Ventilation Systems', 7),
  ('footer_service', 'Cold Storage & Deep Freezer Systems', 8),
  ('footer_service', 'Electrical Work & Wiring', 9),
  ('footer_service', 'After-Sales HVAC Maintenance & Support', 10),
  ('amc_plan', 'Annual Maintenance Contract (AMC)', 1),
  ('amc_plan', 'Comprehensive AMC (CAMC)', 2),
  ('amc_plan', 'Split/Cassette/Tower AC AMC', 3),
  ('amc_plan', 'Ductable AC AMC', 4),
  ('amc_plan', 'VRV/VRF AMC', 5),
  ('amc_plan', 'Chiller AMC', 6)
ON DUPLICATE KEY UPDATE
  sort_order = VALUES(sort_order);

INSERT INTO stats (slug, metric_value, suffix, label, sort_order) VALUES
  ('projects-completed', 500, '+', 'Projects completed', 1),
  ('skilled-technicians', 50, '+', 'Skilled technicians', 2),
  ('years-experience', 10, '+', 'Years of experience', 3),
  ('service-support', 100, '%', 'Service support', 4)
ON DUPLICATE KEY UPDATE
  metric_value = VALUES(metric_value),
  suffix = VALUES(suffix),
  label = VALUES(label),
  sort_order = VALUES(sort_order);

INSERT INTO why_choose_items (slug, title, description, icon_name, sort_order) VALUES
  ('certified-team', 'Certified team', 'Trained technicians who follow proper installation standards.', 'BadgeCheck', 1),
  ('single-window', 'Single-window service', 'AC and electrical work handled by one accountable team.', 'Layers', 2),
  ('transparent-pricing', 'Transparent pricing', 'Clear quotes with no surprise charges.', 'ReceiptText', 3),
  ('quick-response', 'Quick response', 'Fast support for breakdowns and service calls.', 'Clock3', 4),
  ('energy-efficient', 'Energy efficient', 'Right-sized systems that keep power bills in check.', 'Leaf', 5),
  ('warranty-support', 'Warranty and support', 'Backed by warranty and maintenance plans.', 'ShieldCheck', 6)
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  description = VALUES(description),
  icon_name = VALUES(icon_name),
  sort_order = VALUES(sort_order);

INSERT INTO process_steps (step_number, title, description, icon_name) VALUES
  (1, 'Site survey', 'We visit, measure and understand your load, layout and budget.', 'Ruler'),
  (2, 'Design and quote', 'You receive a clear proposal with the right equipment and pricing.', 'ClipboardList'),
  (3, 'Installation', 'Our team installs, wires and tests with minimal disruption.', 'HardHat'),
  (4, 'Support and AMC', 'Regular servicing and quick repairs keep your system efficient.', 'Headphones')
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  description = VALUES(description),
  icon_name = VALUES(icon_name);

INSERT INTO directors (slug, name, role, qualification, bio, photo_url, sort_order) VALUES
  ('ramjanm-sahu', 'Ramjanm Sahu', 'Founder & Managing Director', 'Diploma in Electrical Engineering', 'Specializes in VRF systems, chiller plants and complete air-conditioning solutions. He leads technical planning, project execution and delivery, coordinating teams to provide reliable HVAC solutions for government, private-sector and GeM projects.', '/images/directors/ram-janm-sahu.jpeg', 1),
  ('ashok-kumar', 'Ashok Kumar', 'Founder & Director', 'B.A. LL.B. (Taxation) and MBA in Finance', 'Provides strategic oversight of financial planning, GST, ITR, TDS, accounts and compliance. He supports legal and regulatory coordination, strengthens corporate governance and promotes transparent financial operations, with filings handled by authorised professionals.', '/images/directors/ashok-kumar-sahu.jpeg', 2),
  ('krishna-kanhaiya', 'Krishna Kanhaiya', 'Founder & Executive Director', 'MCA', 'With an MCA and over three years of experience at R.J. Refrigeration & Air Conditioning, Krishna manages administration, documentation, records and internal coordination. He supports day-to-day operations, streamlines office processes and helps teams stay organised for efficient business operations.', '/images/directors/krishna-kanhaiya.jpeg', 3),
  ('advocate-shivani-singh', 'Advocate Shivani Singh', 'Chief Legal Officer', 'B.Sc. in Mathematics, LL.B. and LL.M. in Corporate and Finance', 'She brings legal knowledge and professional advocacy experience to the company. She oversees legal affairs, regulatory compliance, contract review and documentation, while providing legal guidance to support corporate governance and responsible business operations.', '/images/directors/shivani-singh.jpeg', 4)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  role = VALUES(role),
  qualification = VALUES(qualification),
  bio = VALUES(bio),
  photo_url = VALUES(photo_url),
  sort_order = VALUES(sort_order);

INSERT INTO spaces_served (slug, label, icon_name, sort_order) VALUES
  ('homes-apartments', 'Homes and apartments', 'Home', 1),
  ('offices', 'Offices', 'Building2', 2),
  ('shops-showrooms', 'Shops and showrooms', 'Store', 3),
  ('restaurants-cafes', 'Restaurants and cafes', 'UtensilsCrossed', 4),
  ('hotels-banquets', 'Hotels and banquets', 'Hotel', 5),
  ('hospitals-clinics', 'Hospitals and clinics', 'Stethoscope', 6),
  ('factories-warehouses', 'Factories and warehouses', 'Warehouse', 7),
  ('schools-institutes', 'Schools and institutes', 'GraduationCap', 8)
ON DUPLICATE KEY UPDATE
  label = VALUES(label),
  icon_name = VALUES(icon_name),
  sort_order = VALUES(sort_order);

INSERT INTO testimonials (slug, client_name, location, quote, avatar_url, sort_order) VALUES
  ('mohan-rathore', 'Mohan Rathore', 'New Delhi', 'Professional HVAC service, strong coordination and responsive support from a technically knowledgeable team.', '/images/testimonials/customer-delhi.png', 1),
  ('priya-mehta', 'Priya Mehta', 'Faridabad, Haryana', 'A helpful, responsive team that delivered quality installation and commendable customer support.', '/images/testimonials/customer-faridabad.png', 2),
  ('rameshwar-mali', 'Rameshwar Mali', 'Noida, Uttar Pradesh', 'Reliable HVAC service, clear communication and support throughout the process.', '/images/testimonials/customer-noida.png', 3)
ON DUPLICATE KEY UPDATE
  client_name = VALUES(client_name),
  location = VALUES(location),
  quote = VALUES(quote),
  avatar_url = VALUES(avatar_url),
  sort_order = VALUES(sort_order);

INSERT INTO faqs (slug, question, answer, sort_order) VALUES
  ('ac-capacity', 'How do I choose the right AC capacity?', 'It depends on room size, sun exposure, occupancy and equipment. We do a site survey and recommend the capacity that cools well without wasting power.', 1),
  ('amc-contracts', 'Do you offer annual maintenance contracts (AMC)?', 'Yes. We offer AMC and comprehensive AMC plans for split, ductable, VRF and chiller systems.', 2),
  ('electrical-work', 'Can you handle the electrical work too?', 'Yes. We do wiring, panels, power points and load planning, so one team manages the whole job.', 3),
  ('project-start', 'How soon can you start after I approve the quote?', 'Timelines depend on the project size. We share a clear schedule in the quote.', 4)
ON DUPLICATE KEY UPDATE
  question = VALUES(question),
  answer = VALUES(answer),
  sort_order = VALUES(sort_order);

INSERT INTO job_openings (slug, title, department, location, icon_name, eligibility_heading, eligibility_json, skills_json, experience_note, sort_order) VALUES
  (
    'hvac-engineer-chief-engineer',
    'HVAC Engineer / Chief Engineer',
    'Engineering',
    'Faridabad, Haryana',
    'Wrench',
    'Eligibility & Qualifications',
    JSON_ARRAY(
      'Diploma or Bachelor''s degree in Electrical or Mechanical Engineering.',
      'Knowledge of HVAC and VRF/VRV systems.',
      'Understanding of cassette, window, split and ductable AC systems.',
      'Knowledge of HVAC installation, maintenance and troubleshooting.',
      'Relevant industry experience preferred.'
    ),
    JSON_ARRAY(
      'Technical and problem-solving abilities, with knowledge of HVAC equipment and systems.',
      'Good communication and coordination skills.',
      'Team management and leadership abilities.',
      'Willingness to work on project sites.'
    ),
    NULL,
    1
  ),
  (
    'accounts-executive',
    'Accounts Executive',
    'Accounts & Finance',
    'Faridabad, Haryana',
    'Calculator',
    'Eligibility & Qualifications',
    JSON_ARRAY(
      'B.Com, M.Com or a relevant accounting qualification.',
      'Knowledge of GST, TDS and Income Tax.',
      'Understanding of PF, ESI and statutory compliance.',
      'Knowledge of accounting software and MS Excel.',
      'Relevant accounting experience preferred.'
    ),
    JSON_ARRAY(
      'Financial record management, accounting and bookkeeping.',
      'Knowledge of GST returns and TDS.',
      'Bank reconciliation.',
      'Accuracy and attention to detail.'
    ),
    NULL,
    2
  ),
  (
    'ac-technician',
    'AC Technician',
    'Technical & Maintenance',
    'Faridabad, Haryana',
    'Snowflake',
    'Eligibility & Requirements',
    JSON_ARRAY(
      'No specific educational qualification required.',
      'Practical experience in air-conditioning work is required.',
      'Knowledge of split, window and cassette AC systems.',
      'Experience in AC installation, servicing and repair.',
      'Basic understanding of AC maintenance and troubleshooting.',
      'Commercial or industrial AC experience is an advantage.'
    ),
    JSON_ARRAY(
      'Hands-on technical knowledge of air-conditioning systems.',
      'Ability to install, repair and maintain AC units.',
      'Knowledge of basic tools and equipment.',
      'Hardworking and responsible attitude.',
      'Ability to work independently and as part of a team.'
    ),
    'Experienced candidates preferred.',
    3
  )
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  department = VALUES(department),
  location = VALUES(location),
  icon_name = VALUES(icon_name),
  eligibility_heading = VALUES(eligibility_heading),
  eligibility_json = VALUES(eligibility_json),
  skills_json = VALUES(skills_json),
  experience_note = VALUES(experience_note),
  sort_order = VALUES(sort_order);

INSERT INTO career_benefits (benefit_text, sort_order) VALUES
  ('Professional working environment.', 1),
  ('Opportunities for learning, development and career growth.', 2),
  ('Collaborative and supportive team.', 3),
  ('Exposure to HVAC projects and business operations.', 4)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order);

INSERT INTO career_email_subjects (subject_line, sort_order) VALUES
  ('Application for HVAC Engineer', 1),
  ('Application for Chief Engineer', 2),
  ('Application for Accounts Executive', 3),
  ('Application for AC Technician – Faridabad', 4)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order);
