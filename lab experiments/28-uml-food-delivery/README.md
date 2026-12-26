# Experiment 28: UML Class, Use Case and Activity Diagrams for an Online Food Delivery System

**Student:** P Imran Khan  
**Register number:** 192525062

## Aim

Model the entities, actors and order workflow of an online food delivery system.

## Diagrams

- [Class diagram](food_delivery_class.png) shows customers, restaurants, menus, food items, orders, payments and delivery relationships.
- [Use case diagram](food_delivery_use_case.png) shows the goals of customers, restaurants, delivery agents and administrators.
- [Activity diagram](food_delivery_activity.png) follows an order through payment, restaurant acceptance and delivery, including failure and cancellation paths.

## Procedure

1. Define the classes, attributes, operations and relationships in [the class source](food_delivery_class.puml).
2. Identify actors and their interactions in [the use case source](food_delivery_use_case.puml).
3. Model decisions and the order lifecycle in [the activity source](food_delivery_activity.puml).
4. Render the sources with PlantUML and review the generated diagrams.

## Result

All three diagrams were rendered with PlantUML. The editable sources and PNG exports are included.

## Native Umbrello project

Open [Online Food Delivery System](Online_Food_Delivery_System.xmi) in Umbrello. The project contains class, use case and activity diagrams.

The [Umbrello verification run](https://github.com/pimrankhan67890-lang/CSA1024-Software-Engineering/actions/runs/52017724539) loaded the project and exported the following images.

- [Class diagram](evidence/umbrello/class.png)
- [Use case diagram](evidence/umbrello/use-case.png)
- [Activity diagram](evidence/umbrello/activity.png)

The XMI project was generated from the included PlantUML sources and checked using Umbrello's command-line exporter.

## Viva voce

- A class diagram describes classes and relationships.
- Composition represents a whole and its dependent parts.
- An actor is an external role interacting with the system.
- A decision node selects a path according to a condition.
- Cardinality indicates how many objects participate in a relationship.
