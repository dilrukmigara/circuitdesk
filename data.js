const guides=[
  [
    "ros-2-gazebo",
    "Robotics",
    "ROS 2 & Gazebo",
    "Simulate a mobile robot and control its motion with ROS 2."
  ],
  [
    "embedded-software-engineering",
    "Embedded",
    "Embedded Software Engineering",
    "Learn how firmware reads sensors and controls hardware."
  ],
  [
    "fusion-360-essentials",
    "CAD",
    "Fusion 360 Essentials",
    "Sketch parts, assemble a camera mount and test its joints."
  ],
  [
    "electronics-design",
    "Electronics",
    "Electronics Design",
    "Work through circuit design and component selection."
  ],
  [
    "ros-2-with-python",
    "Robotics",
    "ROS 2 with Python",
    "Write your first node, then connect publishers and subscribers."
  ],
  [
    "embedded-cpp",
    "Programming",
    "Embedded C++",
    "Practice memory management and hardware control in C++."
  ],
  [
    "boards-motor-control",
    "Robotics",
    "Boards & Motor Control",
    "Connect Arduino, Raspberry Pi and Jetson to motor drivers."
  ],
  [
    "esp32-pcb-design",
    "Electronics",
    "ESP32 PCB Design",
    "Build a room monitor with a custom board in EasyEDA."
  ],
  [
    "navigation-computer-vision",
    "Robotics",
    "Navigation & Computer Vision",
    "Explore SLAM, path planning and OpenCV tracking."
  ],
  [
    "communication-protocols",
    "Embedded",
    "Communication Protocols",
    "Learn how devices exchange data over UART, SPI and I2C."
  ],
  [
    "scara-robot-arm",
    "CAD",
    "SCARA Robot Arm",
    "Model a pick-and-place mechanism in Fusion 360."
  ],
  [
    "cpp-object-oriented-design",
    "Programming",
    "C++ Object-Oriented Design",
    "Practice classes, constructors and object lifetimes."
  ],
  [
    "mechatronics",
    "Robotics",
    "Mechatronics",
    "Combine mechanical systems, sensors and control logic."
  ],
  [
    "chip-design",
    "Electronics",
    "Chip Design",
    "Progress from logic gates to CPU architecture and HDL."
  ],
  [
    "rfid-mqtt",
    "Embedded",
    "RFID & MQTT",
    "Follow a Sinhala discussion on card readers and IoT messaging."
  ],
  [
    "five-finger-robot-arm",
    "CAD",
    "Five-Finger Robot Arm",
    "Design an articulated hand and explore finger movement."
  ],
  [
    "isaac-lab",
    "Robotics",
    "Isaac Lab",
    "Explore simulated robots and reinforcement learning."
  ],
  [
    "java-kotlin",
    "Embedded",
    "Java & Kotlin",
    "Practice device communication with JVM applications."
  ],
  [
    "vision-alignment-station",
    "Robotics",
    "Vision Alignment Station",
    "Use camera feedback to measure and correct alignment."
  ],
  [
    "xy-inspection-table",
    "CAD",
    "XY Inspection Table",
    "Model a two-axis platform for PCB inspection."
  ],
  [
    "xyz-cad-workshop",
    "CAD",
    "XYZ CAD Workshop",
    "Add a vertical axis and assemble the inspection stage."
  ],
  [
    "motorized-pcb-inspection",
    "CAD",
    "Motorized PCB Inspection",
    "Plan motor-driven movement across three axes."
  ],
  [
    "cpp-backend-engineering",
    "Programming",
    "C++ Backend Engineering",
    "Prepare for the LSEG programme with practical coding exercises."
  ],
  [
    "git-code-hosting",
    "Programming",
    "Git & Code Hosting",
    "Practice version control with GitHub, GitLab and Bitbucket."
  ],
  [
    "iot-engineering",
    "Embedded",
    "IoT Engineering",
    "Connect ESP32 sensors to HTTP APIs and MQTT brokers."
  ],
  [
    "terminal",
    "Basics",
    "Terminal & Files",
    "Mac සහ Ubuntu වල project folder එකක් හදා sensor readings සොයන්න."
  ],
  [
    "robot-maths",
    "Basics",
    "Maths for Robotics",
    "දුර, කාලය සහ රෝදයේ වට ගණනෙන් robot එකේ වේගය ගණනය කරන්න."
  ],
  [
    "binary",
    "Basics",
    "Binary & Digital Logic",
    "Sensor හතරක ON සහ OFF තත්ත්ව එක අංකයක ගබඩා කරන්න."
  ],
  [
    "python-basics",
    "Basics",
    "Python Basics",
    "Python 3 වලින් උෂ්ණත්ව දත්ත කියවා අනතුරු ඇඟවීම් ගණන් කරන්න."
  ],
  [
    "cpp-basics",
    "Basics",
    "C++ Basics",
    "C++17 වලින් sensor අගයන් පරීක්ෂා කර pass by reference ඉගෙනගන්න."
  ],
  [
    "linux-basics",
    "Basics",
    "Linux Basics",
    "Use Ubuntu permissions, pipes and shell scripts to analyse sensor logs."
  ],
  [
    "dsa-cpp",
    "Programming",
    "Data Structures & Algorithms (C++)",
    "Practice DSA with binary search, stacks, queues and BFS robot routing."
  ],
  [
    "power-electronics",
    "Electronics",
    "Power Electronics",
    "Explore PWM, buck and boost converters, efficiency and ripple."
  ],
  [
    "esp32-fundamentals",
    "Embedded",
    "ESP32 Fundamentals",
    "Read GPIO inputs and build a debounced button counter with Arduino IDE."
  ],
  [
    "robotics-software",
    "Robotics",
    "Robotics Software Engineering",
    "Write a ROS 2 obstacle-stop rule and test it with simulated distance readings."
  ],
  [
    "robotics-vision",
    "AI & Machine Learning",
    "Robotics & Computer Vision",
    "Use OpenCV to locate objects on a shelf and measure alignment."
  ],
  [
    "edge-ai",
    "AI & Machine Learning",
    "Edge AI",
    "Train a light-pattern classifier and run inference on sensor readings."
  ],
  [
    "tinyml-camera",
    "AI & Machine Learning",
    "TinyML & Camera AI",
    "Train and evaluate a small camera model for shelf monitoring."
  ],
  [
    "embedded-linux",
    "Embedded",
    "Embedded Linux",
    "Build a sensor gateway, inspect boot stages and run a systemd service."
  ],
  [
    "esp32-low-power",
    "Embedded",
    "ESP32 Low Power & Hardware Debugging",
    "Test deep sleep, timer wake-up and power consumption on an ESP32."
  ],
  [
    "easyeda-pro",
    "Electronics",
    "EasyEDA Pro PCB Design",
    "Design one-, two- and four-layer boards and check Gerber files."
  ],
  [
    "iot-software",
    "Software Engineering & DevOps",
    "IoT Software Engineering",
    "Build a local API and validate incoming device data."
  ],
  [
    "linux-deployment",
    "Software Engineering & DevOps",
    "Linux Build & Deployment",
    "Build a C application for Linux and inspect its target architecture."
  ],
  [
    "python-testing",
    "Software Engineering & DevOps",
    "Python Testing & GitHub Actions",
    "Test a Python gateway locally and automate the checks in CI."
  ],
  [
    "aisle-patrol",
    "Real-World Projects",
    "AislePatrol · ROS 2",
    "Plan a Nav2 patrol route, measure distance and review the mission report."
  ],
  [
    "hexa-01",
    "Real-World Projects",
    "HEXA–01 · Hexapod",
    "Model a six-legged robot and simulate its gait with ROS 2 and Gazebo."
  ]
]