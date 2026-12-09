import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./baseApi";

export type ComponentCategoryReference = { id: number; name: string; sort_order: number };
export type DailyMenuItem = { id: number; modifier_group_id: number; modifier_item_id: number; available: boolean; sold_out: boolean; sort_order: number; item: { id: number; name: string; category?: ComponentCategoryReference | null }; group: { id: number; name: string; role: string } };
export type DailyMenu = { id: number; service_date: string; shift_name: string; starts_at: string; ends_at: string; status: "pending_confirmation" | "confirmed"; profile?: { id: number; name: string }; items: DailyMenuItem[] };
export type DailyMenuSelectionGroup = { id: number; name: string; role: string; items: Array<{ id: number; name: string; category?: ComponentCategoryReference | null }> };
export type DailyMenuSelection = { daily_menu: DailyMenu | null; selection_groups: DailyMenuSelectionGroup[] };
export type MenuProfile = { id: number; name: string; active: boolean; items: Array<{ modifier_group_id: number; modifier_item_id: number; item: { id: number; name: string }; group: { id: number; name: string } }>; schedules: Array<{ id: number; weekday: number; shift_name: string; starts_at: string; ends_at: string }> };

export const menuPlanningApi = createApi({
  reducerPath: "menuPlanningApi", baseQuery, tagTypes: ["DailyMenu", "MenuProfile"], endpoints: builder => ({
    getDailyMenu: builder.query<DailyMenu | null, void>({ query: () => "tenant/daily-menu", transformResponse: (r: { daily_menu: DailyMenu | null }) => r.daily_menu, providesTags: ["DailyMenu"] }),
    getDailyMenuSelection: builder.query<DailyMenuSelection, void>({ query: () => "tenant/daily-menu/selection", providesTags: ["DailyMenu"] }),
    updateDailyMenu: builder.mutation<DailyMenu, { id: number; items: Array<Pick<DailyMenuItem, "modifier_group_id" | "modifier_item_id" | "available" | "sold_out">> }>({ query: ({ id, items }) => ({ url: `tenant/daily-menu/${id}`, method: "PUT", body: { items } }), transformResponse: (r: { daily_menu: DailyMenu }) => r.daily_menu, invalidatesTags: ["DailyMenu"] }),
    confirmDailyMenu: builder.mutation<DailyMenu, number>({ query: id => ({ url: `tenant/daily-menu/${id}/confirm`, method: "POST" }), transformResponse: (r: { daily_menu: DailyMenu }) => r.daily_menu, invalidatesTags: ["DailyMenu"] }),
    restoreDailyMenu: builder.mutation<DailyMenu, number>({ query: id => ({ url: `tenant/daily-menu/${id}/restore`, method: "POST" }), transformResponse: (r: { daily_menu: DailyMenu }) => r.daily_menu, invalidatesTags: ["DailyMenu"] }),
    getMenuProfiles: builder.query<MenuProfile[], void>({ query: () => "tenant/menu-profiles", transformResponse: (r: { profiles: MenuProfile[] }) => r.profiles, providesTags: ["MenuProfile"] }),
    createMenuProfile: builder.mutation<MenuProfile, { name: string; items: Array<{ modifier_group_id: number; modifier_item_id: number }> }>({ query: body => ({ url: "tenant/menu-profiles", method: "POST", body }), invalidatesTags: ["MenuProfile"] }),
    createSchedule: builder.mutation<void, { menu_profile_id: number; weekday: number; shift_name: string; starts_at: string; ends_at: string }>({ query: body => ({ url: "tenant/menu-schedules", method: "POST", body }), invalidatesTags: ["MenuProfile", "DailyMenu"] }),
  }),
});
export const { useGetDailyMenuQuery, useGetDailyMenuSelectionQuery, useUpdateDailyMenuMutation, useConfirmDailyMenuMutation, useRestoreDailyMenuMutation, useGetMenuProfilesQuery, useCreateMenuProfileMutation, useCreateScheduleMutation } = menuPlanningApi;
