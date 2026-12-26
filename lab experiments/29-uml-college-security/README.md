# Experiment 29: UML Class, Use Case and Activity Diagrams for College Security Management

**Student:** P Imran Khan  
**Register number:** 192525062

## Aim

Model personnel duties, attendance, leave approval and monthly salary reporting.

## Diagrams

- [Class diagram](security_management_class.png) models personnel, administrators, duty schedules, locations, attendance, leave and salaries.
- [Use case diagram](security_management_use_case.png) shows the goals of administrators, security personnel and accounts officers.
- [Activity diagram](security_management_activity.png) follows duty assignment, attendance or leave review, and month-end salary reporting.

## Procedure

1. Define classes and relationships in [the class source](security_management_class.puml).
2. Identify actors and their goals in [the use case source](security_management_use_case.puml).
3. Model the duty and leave decisions in [the activity source](security_management_activity.puml).
4. Render the sources with PlantUML and review the diagrams.

## Result

All three diagrams were rendered with PlantUML. The editable sources and PNG exports are included.

## Native Umbrello project

Open [Online Security Management System](Online_Security_Management_System.xmi) in Umbrello. The project contains class, use case and activity diagrams.

The [Umbrello verification run](https://github.com/pimrankhan67890-lang/CSA1024-Software-Engineering/actions/runs/52017724539) loaded the project and exported the following images.

- [Class diagram](evidence/umbrello/class.png)
- [Use case diagram](evidence/umbrello/use-case.png)
- [Activity diagram](evidence/umbrello/activity.png)

The XMI project was generated from the included PlantUML sources and checked using Umbrello's command-line exporter.

## Viva voce

- An association connects related model elements.
- A duty schedule records time and location assignments.
- An administrator reviews leave requests.
- Attendance supports duty verification and salary calculation.
- A use case diagram shows actor goals and system services.
