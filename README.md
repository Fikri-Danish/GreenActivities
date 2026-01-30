[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/sikCRFk_)
# Green Activities

Green Activities is a mobile application that allows users to record and track eco-friendly activities that contribute to Singapore’s Green Plan 2030, helping users stay engaged with sustainable practices through activity tracking and milestones.

---

## What is this app about?

This mobile application is developed as part of a team project.  
It connects to a backend **web service (API)** to retrieve and store data, ensuring that information persists across sessions and devices.

---

## Notable features of the app

- User-friendly mobile interface
- Integration with a backend web service
- Data stored and retrieved via RESTful API calls
- Error handling and input validation
- Activity tracking aligned with Singapore’s Green Plan 2030 pillars
- Support for multiple pillars per activity
- Milestone system that awards titles for every five activities added
- Persistent data across sessions and devices

---

## Backend Web Service

This app communicates with a backend web service using HTTP requests.  
The table below documents the available API routes used by the mobile application.

### API Routes Documentation

| Route | HTTP Method | Description | Request Body / Parameters |
|------|------------|-------------|----------------------------|
| `/allactivities` | Get | Retrieves all green activities | None |
| `/addactivity` | POST | Creates a new green activity | JSON (activity_name, activity_description, activity_image, pillars, date) |
| `/editactivity/:id` | PUT | Updates an existing activity by ID | URL param (id) + JSON (any of: activity_name, activity_description, activity_image, pillars, date) |
| `/deleteactivity/:id` | DELETE | Deletes an activity by ID | URL param (id) |

---

## Screenshots of the mobile app

The screenshots below showcase the key screens of the mobile application.

| **Home Page** | **Activity List Page** | **Add Activity Page** | **Acitivty Detail Page** |
|--------------------------|---------------------------|-------------------------------------|-------------------------------------|
| ![Home](./assets/home_screen.gif) | ![ActivityList](./assets/activity_list.gif) | ![AddActivity](./assets/add_activity.gif) | ![Activity Detail](./assets/activity_details.gif) |

---

## Video walkthrough of the app

A short video demonstrating the features and flow of the application:  
https://www.youtube.com/watch?v=somevideoplaceholder

---

## Team Contributions

As this is a team project, each member’s role and contributions are documented below.

| Name | Role | Responsibilities |
|------|------|------------------|
| Koh Jia Ming | Frontend Developer | UI design, layout, screen navigation |
| Mohammed Danish Fikri Bin Mohammed Ridzuan | Backend Developer | API routes, database integration, additional features on Frontend |

---
