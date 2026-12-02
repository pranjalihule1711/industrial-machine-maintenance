-- =====================================================================
-- SAMPLE DATA for Industrial Machine Maintenance
-- Safe to run more than once: every INSERT skips rows that already exist.
-- Run it AFTER the app has started once (so the tables exist),
-- connected to the database "industrial_maintenance".
-- Order matters: types -> technicians -> machines -> faults -> maintenance.
-- =====================================================================

-- 1) MACHINE TYPES ----------------------------------------------------
INSERT INTO machine_types (name, description)
SELECT v.name, v.description
FROM (VALUES
          ('CNC Machine',      'Computer Numerical Control machine'),
          ('Hydraulic Press',  'Industrial hydraulic pressing machine'),
          ('Conveyor System',  'Material handling and assembly line conveyors'),
          ('Industrial Robot', 'Robotic arms for welding, handling and palletizing'),
          ('Air Compressor',   'Compressed air supply equipment'),
          ('Power Equipment',  'Generators, boilers and other utility equipment')
     ) AS v(name, description)
WHERE NOT EXISTS (SELECT 1 FROM machine_types t WHERE t.name = v.name);

-- 2) TECHNICIANS ------------------------------------------------------
INSERT INTO technicians (name, specialization, email, phone, available)
SELECT v.name, v.specialization, v.email, v.phone, v.available
FROM (VALUES
          ('Amit Patil',       'Mechanical',  'amit@example.com',   '9876543210', TRUE),
          ('Neha Sharma',      'Electrical',  'neha@example.com',   '9876543211', TRUE),
          ('Rahul Deshmukh',   'Hydraulics',  'rahul@example.com',  '9876543212', TRUE),
          ('Priya Kulkarni',   'Robotics/PLC','priya@example.com',  '9876543213', FALSE),
          ('Sanjay More',      'Utilities',   'sanjay@example.com', '9876543214', TRUE)
     ) AS v(name, specialization, email, phone, available)
WHERE NOT EXISTS (SELECT 1 FROM technicians t WHERE t.email = v.email);

-- 3) MACHINES ---------------------------------------------------------
INSERT INTO machines (machine_code, name, manufacturer, model, location, operating_hours, status, criticality, machine_type_id)
SELECT v.code, v.name, v.manufacturer, v.model, v.location, v.hours, v.status, v.criticality, mt.id
FROM (VALUES
          ('CNC-001', 'CNC Lathe',              'Siemens',        'SL-500',      'Plant A',    1250.5,  'RUNNING',           'HIGH',     'CNC Machine'),
          ('CNC-002', 'CNC Milling Machine',    'Haas',           'VF-2',        'Plant A',    3420.0,  'UNDER_MAINTENANCE', 'HIGH',     'CNC Machine'),
          ('HYD-001', 'Hydraulic Press 200T',   'Bosch Rexroth',  'HP-200',      'Plant B',    5120.75, 'RUNNING',           'CRITICAL', 'Hydraulic Press'),
          ('HYD-002', 'Hydraulic Press 100T',   'Enerpac',        'HP-100',      'Plant B',    2210.0,  'IDLE',              'MEDIUM',   'Hydraulic Press'),
          ('CNV-001', 'Assembly Line Conveyor', 'Interroll',      'RM-8',        'Plant A',    8760.0,  'RUNNING',           'MEDIUM',   'Conveyor System'),
          ('ROB-001', 'Welding Robot',          'ABB',            'IRB-2600',    'Plant C',    4100.25, 'RUNNING',           'HIGH',     'Industrial Robot'),
          ('ROB-002', 'Palletizing Robot',      'FANUC',          'M-410iC',     'Plant C',    1890.0,  'BREAKDOWN',         'HIGH',     'Industrial Robot'),
          ('CMP-001', 'Screw Air Compressor',   'Atlas Copco',    'GA-75',       'Utility Block', 12050.5, 'RUNNING',        'CRITICAL', 'Air Compressor'),
          ('GEN-001', 'Diesel Generator',       'Cummins',        'C500D5',      'Utility Block', 640.0,   'IDLE',           'CRITICAL', 'Power Equipment'),
          ('BLR-001', 'Steam Boiler',           'Thermax',        'TB-1000',     'Plant B',    15300.0, 'RETIRED',           'LOW',      'Power Equipment')
     ) AS v(code, name, manufacturer, model, location, hours, status, criticality, type_name)
         JOIN machine_types mt ON mt.name = v.type_name
WHERE NOT EXISTS (SELECT 1 FROM machines m WHERE m.machine_code = v.code);

-- 4) FAULT LOGS -------------------------------------------------------
INSERT INTO fault_logs (fault_code, description, severity, status, reported_at, resolved_at, machine_id, technician_id)
SELECT v.code, v.descr, v.severity, v.status, v.reported::timestamp, v.resolved::timestamp, m.id, t.id
FROM (VALUES
          ('F-1001', 'Abnormal spindle vibration',            'HIGH',     'INVESTIGATING', '2026-10-01 09:30', NULL,               'CNC-001', 'amit@example.com'),
          ('F-1002', 'Coolant pump failure',                  'MEDIUM',   'RESOLVED',      '2026-09-25 14:10', '2026-09-26 11:00', 'CNC-002', 'amit@example.com'),
          ('F-1003', 'Hydraulic oil leakage at main cylinder','CRITICAL', 'OPEN',          '2026-10-03 07:45', NULL,               'HYD-001', 'rahul@example.com'),
          ('F-1004', 'Servo motor overheating on axis 3',     'HIGH',     'OPEN',          '2026-10-04 16:20', NULL,               'ROB-002', 'priya@example.com'),
          ('F-1005', 'Pressure drop in outlet line',          'LOW',      'RESOLVED',      '2026-09-18 10:00', '2026-09-18 15:30', 'CMP-001', 'neha@example.com'),
          ('F-1006', 'Conveyor belt misalignment',            'MEDIUM',   'OPEN',          '2026-10-05 08:15', NULL,               'CNV-001', NULL)
     ) AS v(code, descr, severity, status, reported, resolved, machine_code, tech_email)
         JOIN machines m ON m.machine_code = v.machine_code
         LEFT JOIN technicians t ON t.email = v.tech_email
WHERE NOT EXISTS (SELECT 1 FROM fault_logs f WHERE f.fault_code = v.code);

-- 5) MAINTENANCE RECORDS ----------------------------------------------
INSERT INTO maintenance_records (maintenance_date, maintenance_type, description, cost, downtime_hours, remarks, machine_id, technician_id)
SELECT v.dt::date, v.mtype, v.descr, v.cost, v.downtime, v.remarks, m.id, t.id
FROM (VALUES
          ('2026-10-05', 'PREVENTIVE', 'Lubrication and bearing inspection',   4500.00,  3.5, 'Machine returned to production', 'CNC-001', 'amit@example.com'),
          ('2026-09-26', 'CORRECTIVE', 'Replaced coolant pump',               12800.00,  6.0, 'Spare part from store',          'CNC-002', 'amit@example.com'),
          ('2026-09-10', 'PREVENTIVE', 'Hydraulic oil change and filter swap', 9200.00,  4.0, 'Oil level normal',               'HYD-001', 'rahul@example.com'),
          ('2026-08-22', 'PREDICTIVE', 'Vibration analysis on drive motor',    3500.00,  1.5, 'Bearings within limits',         'CNV-001', 'neha@example.com'),
          ('2026-09-18', 'CORRECTIVE', 'Cleaned intake filter, reset valve',   2100.00,  2.0, NULL,                             'CMP-001', 'neha@example.com'),
          ('2026-07-30', 'BREAKDOWN',  'Emergency repair of welding torch',   18500.00, 12.0, 'Torch assembly replaced',        'ROB-001', 'priya@example.com'),
          ('2026-09-01', 'PREVENTIVE', 'Fuel system check and load test',      6700.00,  2.5, 'Passed 4-hour load test',        'GEN-001', 'sanjay@example.com'),
          ('2026-06-15', 'PREDICTIVE', 'Thermal imaging of electrical panel',  2800.00,  1.0, 'No hot spots found',             'HYD-002', 'neha@example.com')
     ) AS v(dt, mtype, descr, cost, downtime, remarks, machine_code, tech_email)
         JOIN machines m ON m.machine_code = v.machine_code
         JOIN technicians t ON t.email = v.tech_email
WHERE NOT EXISTS (
    SELECT 1 FROM maintenance_records r
    WHERE r.machine_id = m.id AND r.maintenance_date = v.dt::date AND r.maintenance_type = v.mtype);

-- 6) CHECK WHAT WAS INSERTED ------------------------------------------
SELECT 'machine_types' AS "table", COUNT(*) FROM machine_types
UNION ALL SELECT 'technicians', COUNT(*) FROM technicians
UNION ALL SELECT 'machines', COUNT(*) FROM machines
UNION ALL SELECT 'fault_logs', COUNT(*) FROM fault_logs
UNION ALL SELECT 'maintenance_records', COUNT(*) FROM maintenance_records;

-- =====================================================================
-- OPTIONAL RESET: wipes ALL data and restarts ids from 1 (uncomment to use)
-- =====================================================================
-- TRUNCATE maintenance_records, fault_logs, machines, technicians, machine_types RESTART IDENTITY CASCADE;
