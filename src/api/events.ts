import type { EventData } from "../types"
import { API_BASE_URL, apiFetch } from "./api"

export const fetchEvents = async (): Promise<EventData[]> => {
   try {
      const response = await apiFetch(`${API_BASE_URL}/v1/events`)

      if (!response.ok) {
         throw new Error(`Error fetching events: ${response.status}`)
      }

      return await response.json()
   } catch (error) {
      console.error("Failed to fetch events:", error)
      throw error
   }
}

export const createEvent = async (
   event: Omit<EventData, "id" | "ownerId">
): Promise<EventData> => {
   try {
      const response = await apiFetch(`${API_BASE_URL}/v1/events`, {
         method: "POST",
         body: JSON.stringify(event),
      })

      if (!response.ok) {
         throw new Error(`Error creating event: ${response.status}`)
      }

      return await response.json()
   } catch (error) {
      console.error("Failed to create event:", error)
      throw error
   }
}

export const deleteEvent = async (
   eventId: number
): Promise<void> => {
   try {
      const response = await apiFetch(`${API_BASE_URL}/v1/events/${eventId}`, {
         method: "DELETE",
      })

      if (!response.ok) {
         throw new Error(`Error deleting event: ${response.status}`)
      }
   } catch (error) {
      console.error(`Failed to delete event ${eventId}: `, error)
      throw error
   }
}

export const fetchEventById = async (
   eventId: number
): Promise<EventData> => {
   try {
      const response = await apiFetch(`${API_BASE_URL}/v1/events/${eventId}`)

      if (!response.ok) {
         throw new Error(`Error deleting event: ${response.status}`)
      }

      return await response.json()
   } catch (error) {
      console.error(`Failed to fetch event ${eventId}: `, error)
      throw error
   }
}

export const updateEvent = async (
   eventId: number,
   eventData: Omit<EventData, "id" | "attendees" | "ownerId">
): Promise<EventData> => {
   try {
      const response = await apiFetch(`${API_BASE_URL}/v1/events/${eventId}`, {
         method: "PUT",
         body: JSON.stringify(eventData)
      })

      if (!response.ok) {
         throw new Error(`Error editing event: ${response.status}`)
      }

      return await response.json()
   } catch (error) {
      console.error(`Failed updating event ${eventId}: `, error)
      throw error
   }
}


