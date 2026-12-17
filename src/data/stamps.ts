import { CanvasGrid } from "@/types/pixel-art";

export interface Stamp {
    id: string;
    name: string;
    category: string;
    width: number;
    height: number;
    data: CanvasGrid;
}

const createGrid = (width: number, height: number, pixels: { x: number; y: number; color: string }[]): CanvasGrid => {
    const grid: CanvasGrid = Array(height).fill(null).map(() => Array(width).fill("transparent"));
    pixels.forEach(({ x, y, color }) => {
        if (y >= 0 && y < height && x >= 0 && x < width) {
            grid[y][x] = color;
        }
    });
    return grid;
};

export const PREMADE_STAMPS: Stamp[] = [
    // --- UI & Interface ---
    {
        id: "ui_btn_idle",
        name: "Pixel Button",
        category: "UI & Interface",
        width: 10,
        height: 5,
        data: createGrid(10, 5, [
            { x: 0, y: 0, color: "#9CA3AF" }, { x: 1, y: 0, color: "#9CA3AF" }, { x: 2, y: 0, color: "#9CA3AF" }, { x: 3, y: 0, color: "#9CA3AF" }, { x: 4, y: 0, color: "#9CA3AF" }, { x: 5, y: 0, color: "#9CA3AF" }, { x: 6, y: 0, color: "#9CA3AF" }, { x: 7, y: 0, color: "#9CA3AF" }, { x: 8, y: 0, color: "#9CA3AF" }, { x: 9, y: 0, color: "#9CA3AF" },
            { x: 0, y: 1, color: "#9CA3AF" }, { x: 1, y: 1, color: "#F3F4F6" }, { x: 2, y: 1, color: "#F3F4F6" }, { x: 3, y: 1, color: "#F3F4F6" }, { x: 4, y: 1, color: "#F3F4F6" }, { x: 5, y: 1, color: "#F3F4F6" }, { x: 6, y: 1, color: "#F3F4F6" }, { x: 7, y: 1, color: "#F3F4F6" }, { x: 8, y: 1, color: "#F3F4F6" }, { x: 9, y: 1, color: "#6B7280" },
            { x: 0, y: 2, color: "#9CA3AF" }, { x: 1, y: 2, color: "#F3F4F6" }, { x: 2, y: 2, color: "#D1D5DB" }, { x: 3, y: 2, color: "#D1D5DB" }, { x: 4, y: 2, color: "#D1D5DB" }, { x: 5, y: 2, color: "#D1D5DB" }, { x: 6, y: 2, color: "#D1D5DB" }, { x: 7, y: 2, color: "#F3F4F6" }, { x: 8, y: 2, color: "#F3F4F6" }, { x: 9, y: 2, color: "#6B7280" },
            { x: 0, y: 3, color: "#9CA3AF" }, { x: 1, y: 3, color: "#F3F4F6" }, { x: 2, y: 3, color: "#F3F4F6" }, { x: 3, y: 3, color: "#F3F4F6" }, { x: 4, y: 3, color: "#F3F4F6" }, { x: 5, y: 3, color: "#F3F4F6" }, { x: 6, y: 3, color: "#F3F4F6" }, { x: 7, y: 3, color: "#F3F4F6" }, { x: 8, y: 3, color: "#F3F4F6" }, { x: 9, y: 3, color: "#6B7280" },
            { x: 0, y: 4, color: "#4B5563" }, { x: 1, y: 4, color: "#4B5563" }, { x: 2, y: 4, color: "#4B5563" }, { x: 3, y: 4, color: "#4B5563" }, { x: 4, y: 4, color: "#4B5563" }, { x: 5, y: 4, color: "#4B5563" }, { x: 6, y: 4, color: "#4B5563" }, { x: 7, y: 4, color: "#4B5563" }, { x: 8, y: 4, color: "#4B5563" }, { x: 9, y: 4, color: "#4B5563" },
        ])
    },
    {
        id: "ui_btn_pressed",
        name: "Button (Pres)",
        category: "UI & Interface",
        width: 10,
        height: 5,
        data: createGrid(10, 5, [
            { x: 0, y: 0, color: "#4B5563" }, { x: 1, y: 0, color: "#4B5563" }, { x: 2, y: 0, color: "#4B5563" }, { x: 3, y: 0, color: "#4B5563" }, { x: 4, y: 0, color: "#4B5563" }, { x: 5, y: 0, color: "#4B5563" }, { x: 6, y: 0, color: "#4B5563" }, { x: 7, y: 0, color: "#4B5563" }, { x: 8, y: 0, color: "#4B5563" }, { x: 9, y: 0, color: "#4B5563" },
            { x: 0, y: 1, color: "#4B5563" }, { x: 1, y: 1, color: "#9CA3AF" }, { x: 2, y: 1, color: "#9CA3AF" }, { x: 3, y: 1, color: "#9CA3AF" }, { x: 4, y: 1, color: "#9CA3AF" }, { x: 5, y: 1, color: "#9CA3AF" }, { x: 6, y: 1, color: "#9CA3AF" }, { x: 7, y: 1, color: "#9CA3AF" }, { x: 8, y: 1, color: "#9CA3AF" }, { x: 9, y: 1, color: "#4B5563" },
            { x: 0, y: 2, color: "#4B5563" }, { x: 1, y: 2, color: "#9CA3AF" }, { x: 2, y: 2, color: "#D1D5DB" }, { x: 3, y: 2, color: "#D1D5DB" }, { x: 4, y: 2, color: "#D1D5DB" }, { x: 5, y: 2, color: "#D1D5DB" }, { x: 6, y: 2, color: "#D1D5DB" }, { x: 7, y: 2, color: "#9CA3AF" }, { x: 8, y: 2, color: "#9CA3AF" }, { x: 9, y: 2, color: "#4B5563" },
            { x: 0, y: 3, color: "#4B5563" }, { x: 1, y: 3, color: "#9CA3AF" }, { x: 2, y: 3, color: "#D1D5DB" }, { x: 3, y: 3, color: "#D1D5DB" }, { x: 4, y: 3, color: "#D1D5DB" }, { x: 5, y: 3, color: "#D1D5DB" }, { x: 6, y: 3, color: "#D1D5DB" }, { x: 7, y: 3, color: "#9CA3AF" }, { x: 8, y: 3, color: "#9CA3AF" }, { x: 9, y: 3, color: "#4B5563" },
            { x: 0, y: 4, color: "#4B5563" }, { x: 1, y: 4, color: "#4B5563" }, { x: 2, y: 4, color: "#4B5563" }, { x: 3, y: 4, color: "#4B5563" }, { x: 4, y: 4, color: "#4B5563" }, { x: 5, y: 4, color: "#4B5563" }, { x: 6, y: 4, color: "#4B5563" }, { x: 7, y: 4, color: "#4B5563" }, { x: 8, y: 4, color: "#4B5563" }, { x: 9, y: 4, color: "#4B5563" },
        ])
    },
    {
        id: "ui_checkbox_unchecked",
        name: "Checkbox (Off)",
        category: "UI & Interface",
        width: 7,
        height: 7,
        data: createGrid(7, 7, [
            { x: 0, y: 0, color: "#374151" }, { x: 1, y: 0, color: "#374151" }, { x: 2, y: 0, color: "#374151" }, { x: 3, y: 0, color: "#374151" }, { x: 4, y: 0, color: "#374151" }, { x: 5, y: 0, color: "#374151" }, { x: 6, y: 0, color: "#374151" },
            { x: 0, y: 1, color: "#374151" }, { x: 1, y: 1, color: "#D1D5DB" }, { x: 2, y: 1, color: "#D1D5DB" }, { x: 3, y: 1, color: "#D1D5DB" }, { x: 4, y: 1, color: "#D1D5DB" }, { x: 5, y: 1, color: "#D1D5DB" }, { x: 6, y: 1, color: "#374151" },
            { x: 0, y: 2, color: "#374151" }, { x: 1, y: 2, color: "#D1D5DB" }, { x: 2, y: 2, color: "#F9FAFB" }, { x: 3, y: 2, color: "#F9FAFB" }, { x: 4, y: 2, color: "#F9FAFB" }, { x: 5, y: 2, color: "#D1D5DB" }, { x: 6, y: 2, color: "#374151" },
            { x: 0, y: 3, color: "#374151" }, { x: 1, y: 3, color: "#D1D5DB" }, { x: 2, y: 3, color: "#F9FAFB" }, { x: 3, y: 3, color: "#F9FAFB" }, { x: 4, y: 3, color: "#F9FAFB" }, { x: 5, y: 3, color: "#D1D5DB" }, { x: 6, y: 3, color: "#374151" },
            { x: 0, y: 4, color: "#374151" }, { x: 1, y: 4, color: "#D1D5DB" }, { x: 2, y: 4, color: "#F9FAFB" }, { x: 3, y: 4, color: "#F9FAFB" }, { x: 4, y: 4, color: "#F9FAFB" }, { x: 5, y: 4, color: "#D1D5DB" }, { x: 6, y: 4, color: "#374151" },
            { x: 0, y: 5, color: "#374151" }, { x: 1, y: 5, color: "#D1D5DB" }, { x: 2, y: 5, color: "#D1D5DB" }, { x: 3, y: 5, color: "#D1D5DB" }, { x: 4, y: 5, color: "#D1D5DB" }, { x: 5, y: 5, color: "#D1D5DB" }, { x: 6, y: 5, color: "#374151" },
            { x: 0, y: 6, color: "#374151" }, { x: 1, y: 6, color: "#374151" }, { x: 2, y: 6, color: "#374151" }, { x: 3, y: 6, color: "#374151" }, { x: 4, y: 6, color: "#374151" }, { x: 5, y: 6, color: "#374151" }, { x: 6, y: 6, color: "#374151" },
        ])
    },
    {
        id: "ui_checkbox_checked",
        name: "Checkbox (On)",
        category: "UI & Interface",
        width: 7,
        height: 7,
        data: createGrid(7, 7, [
            { x: 0, y: 0, color: "#374151" }, { x: 1, y: 0, color: "#374151" }, { x: 2, y: 0, color: "#374151" }, { x: 3, y: 0, color: "#374151" }, { x: 4, y: 0, color: "#374151" }, { x: 5, y: 0, color: "#374151" }, { x: 6, y: 0, color: "#374151" },
            { x: 0, y: 1, color: "#374151" }, { x: 1, y: 1, color: "#F9FAFB" }, { x: 2, y: 1, color: "#F9FAFB" }, { x: 3, y: 1, color: "#F9FAFB" }, { x: 4, y: 1, color: "#F9FAFB" }, { x: 5, y: 1, color: "#F9FAFB" }, { x: 6, y: 1, color: "#374151" },
            { x: 0, y: 2, color: "#374151" }, { x: 1, y: 2, color: "#F9FAFB" }, { x: 2, y: 2, color: "#F9FAFB" }, { x: 3, y: 2, color: "#F9FAFB" }, { x: 4, y: 2, color: "#10B981" }, { x: 5, y: 2, color: "#F9FAFB" }, { x: 6, y: 2, color: "#374151" },
            { x: 0, y: 3, color: "#374151" }, { x: 1, y: 3, color: "#F9FAFB" }, { x: 2, y: 3, color: "#F9FAFB" }, { x: 3, y: 3, color: "#10B981" }, { x: 4, y: 3, color: "#10B981" }, { x: 5, y: 3, color: "#F9FAFB" }, { x: 6, y: 3, color: "#374151" },
            { x: 0, y: 4, color: "#374151" }, { x: 1, y: 4, color: "#10B981" }, { x: 2, y: 4, color: "#10B981" }, { x: 3, y: 4, color: "#10B981" }, { x: 4, y: 4, color: "#F9FAFB" }, { x: 5, y: 4, color: "#F9FAFB" }, { x: 6, y: 4, color: "#374151" },
            { x: 0, y: 5, color: "#374151" }, { x: 1, y: 5, color: "#F9FAFB" }, { x: 2, y: 5, color: "#10B981" }, { x: 3, y: 5, color: "#F9FAFB" }, { x: 4, y: 5, color: "#F9FAFB" }, { x: 5, y: 5, color: "#F9FAFB" }, { x: 6, y: 5, color: "#374151" },
            { x: 0, y: 6, color: "#374151" }, { x: 1, y: 6, color: "#374151" }, { x: 2, y: 6, color: "#374151" }, { x: 3, y: 6, color: "#374151" }, { x: 4, y: 6, color: "#374151" }, { x: 5, y: 6, color: "#374151" }, { x: 6, y: 6, color: "#374151" },
        ])
    },
    {
        id: "ui_radio_off",
        name: "Radio (Off)",
        category: "UI & Interface",
        width: 7,
        height: 7,
        data: createGrid(7, 7, [
            { x: 2, y: 0, color: "#374151" }, { x: 3, y: 0, color: "#374151" }, { x: 4, y: 0, color: "#374151" },
            { x: 1, y: 1, color: "#374151" }, { x: 2, y: 1, color: "#D1D5DB" }, { x: 3, y: 1, color: "#D1D5DB" }, { x: 4, y: 1, color: "#D1D5DB" }, { x: 5, y: 1, color: "#374151" },
            { x: 0, y: 2, color: "#374151" }, { x: 1, y: 2, color: "#D1D5DB" }, { x: 2, y: 2, color: "#F9FAFB" }, { x: 3, y: 2, color: "#F9FAFB" }, { x: 4, y: 2, color: "#F9FAFB" }, { x: 5, y: 2, color: "#D1D5DB" }, { x: 6, y: 2, color: "#374151" },
            { x: 0, y: 3, color: "#374151" }, { x: 1, y: 3, color: "#D1D5DB" }, { x: 2, y: 3, color: "#F9FAFB" }, { x: 3, y: 3, color: "#F9FAFB" }, { x: 4, y: 3, color: "#F9FAFB" }, { x: 5, y: 3, color: "#D1D5DB" }, { x: 6, y: 3, color: "#374151" },
            { x: 0, y: 4, color: "#374151" }, { x: 1, y: 4, color: "#D1D5DB" }, { x: 2, y: 4, color: "#F9FAFB" }, { x: 3, y: 4, color: "#F9FAFB" }, { x: 4, y: 4, color: "#F9FAFB" }, { x: 5, y: 4, color: "#D1D5DB" }, { x: 6, y: 4, color: "#374151" },
            { x: 1, y: 5, color: "#374151" }, { x: 2, y: 5, color: "#D1D5DB" }, { x: 3, y: 5, color: "#D1D5DB" }, { x: 4, y: 5, color: "#D1D5DB" }, { x: 5, y: 5, color: "#374151" },
            { x: 2, y: 6, color: "#374151" }, { x: 3, y: 6, color: "#374151" }, { x: 4, y: 6, color: "#374151" },
        ])
    },
    {
        id: "ui_toggle_off",
        name: "Toggle (Off)",
        category: "UI & Interface",
        width: 10,
        height: 6,
        data: createGrid(10, 6, [
            { x: 2, y: 0, color: "#9CA3AF" }, { x: 3, y: 0, color: "#9CA3AF" }, { x: 4, y: 0, color: "#9CA3AF" }, { x: 5, y: 0, color: "#9CA3AF" }, { x: 6, y: 0, color: "#9CA3AF" }, { x: 7, y: 0, color: "#9CA3AF" },
            { x: 1, y: 1, color: "#9CA3AF" }, { x: 2, y: 1, color: "#E5E7EB" }, { x: 3, y: 1, color: "#E5E7EB" }, { x: 4, y: 1, color: "#E5E7EB" }, { x: 5, y: 1, color: "#E5E7EB" }, { x: 6, y: 1, color: "#E5E7EB" }, { x: 7, y: 1, color: "#E5E7EB" }, { x: 8, y: 1, color: "#9CA3AF" },
            { x: 0, y: 2, color: "#9CA3AF" }, { x: 1, y: 2, color: "#E5E7EB" }, { x: 2, y: 2, color: "#F9FAFB" }, { x: 3, y: 2, color: "#F9FAFB" }, { x: 4, y: 2, color: "#9CA3AF" }, { x: 5, y: 2, color: "#E5E7EB" }, { x: 6, y: 2, color: "#E5E7EB" }, { x: 7, y: 2, color: "#E5E7EB" }, { x: 8, y: 2, color: "#E5E7EB" }, { x: 9, y: 2, color: "#9CA3AF" },
            { x: 0, y: 3, color: "#9CA3AF" }, { x: 1, y: 3, color: "#E5E7EB" }, { x: 2, y: 3, color: "#F9FAFB" }, { x: 3, y: 3, color: "#F9FAFB" }, { x: 4, y: 3, color: "#9CA3AF" }, { x: 5, y: 3, color: "#E5E7EB" }, { x: 6, y: 3, color: "#E5E7EB" }, { x: 7, y: 3, color: "#E5E7EB" }, { x: 8, y: 3, color: "#E5E7EB" }, { x: 9, y: 3, color: "#9CA3AF" },
            { x: 1, y: 4, color: "#9CA3AF" }, { x: 2, y: 4, color: "#E5E7EB" }, { x: 3, y: 4, color: "#E5E7EB" }, { x: 4, y: 4, color: "#E5E7EB" }, { x: 5, y: 4, color: "#E5E7EB" }, { x: 6, y: 4, color: "#E5E7EB" }, { x: 7, y: 4, color: "#E5E7EB" }, { x: 8, y: 4, color: "#9CA3AF" },
            { x: 2, y: 5, color: "#9CA3AF" }, { x: 3, y: 5, color: "#9CA3AF" }, { x: 4, y: 5, color: "#9CA3AF" }, { x: 5, y: 5, color: "#9CA3AF" }, { x: 6, y: 5, color: "#9CA3AF" }, { x: 7, y: 5, color: "#9CA3AF" },
        ])
    },
    {
        id: "ui_toggle_on",
        name: "Toggle (On)",
        category: "UI & Interface",
        width: 10,
        height: 6,
        data: createGrid(10, 6, [
            { x: 2, y: 0, color: "#10B981" }, { x: 3, y: 0, color: "#10B981" }, { x: 4, y: 0, color: "#10B981" }, { x: 5, y: 0, color: "#10B981" }, { x: 6, y: 0, color: "#10B981" }, { x: 7, y: 0, color: "#10B981" },
            { x: 1, y: 1, color: "#10B981" }, { x: 2, y: 1, color: "#D1FAE5" }, { x: 3, y: 1, color: "#D1FAE5" }, { x: 4, y: 1, color: "#D1FAE5" }, { x: 5, y: 1, color: "#D1FAE5" }, { x: 6, y: 1, color: "#D1FAE5" }, { x: 7, y: 1, color: "#D1FAE5" }, { x: 8, y: 1, color: "#10B981" },
            { x: 0, y: 2, color: "#10B981" }, { x: 1, y: 2, color: "#D1FAE5" }, { x: 2, y: 2, color: "#D1FAE5" }, { x: 3, y: 2, color: "#D1FAE5" }, { x: 4, y: 2, color: "#D1FAE5" }, { x: 5, y: 2, color: "#10B981" }, { x: 6, y: 2, color: "#F9FAFB" }, { x: 7, y: 2, color: "#F9FAFB" }, { x: 8, y: 2, color: "#10B981" }, { x: 9, y: 2, color: "#10B981" },
            { x: 0, y: 3, color: "#10B981" }, { x: 1, y: 3, color: "#D1FAE5" }, { x: 2, y: 3, color: "#D1FAE5" }, { x: 3, y: 3, color: "#D1FAE5" }, { x: 4, y: 3, color: "#D1FAE5" }, { x: 5, y: 3, color: "#10B981" }, { x: 6, y: 3, color: "#F9FAFB" }, { x: 7, y: 3, color: "#F9FAFB" }, { x: 8, y: 3, color: "#10B981" }, { x: 9, y: 3, color: "#10B981" },
            { x: 1, y: 4, color: "#10B981" }, { x: 2, y: 4, color: "#D1FAE5" }, { x: 3, y: 4, color: "#D1FAE5" }, { x: 4, y: 4, color: "#D1FAE5" }, { x: 5, y: 4, color: "#D1FAE5" }, { x: 6, y: 4, color: "#D1FAE5" }, { x: 7, y: 4, color: "#D1FAE5" }, { x: 8, y: 4, color: "#10B981" },
            { x: 2, y: 5, color: "#10B981" }, { x: 3, y: 5, color: "#10B981" }, { x: 4, y: 5, color: "#10B981" }, { x: 5, y: 5, color: "#10B981" }, { x: 6, y: 5, color: "#10B981" }, { x: 7, y: 5, color: "#10B981" },
        ])
    },
    {
        id: "ui_slider",
        name: "Slider Bar",
        category: "UI & Interface",
        width: 12,
        height: 5,
        data: createGrid(12, 5, [
            { x: 0, y: 2, color: "#9CA3AF" }, { x: 1, y: 2, color: "#9CA3AF" }, { x: 2, y: 2, color: "#9CA3AF" }, { x: 3, y: 2, color: "#9CA3AF" }, { x: 4, y: 2, color: "#9CA3AF" }, { x: 5, y: 2, color: "#9CA3AF" }, { x: 6, y: 2, color: "#9CA3AF" }, { x: 7, y: 2, color: "#9CA3AF" }, { x: 8, y: 2, color: "#9CA3AF" }, { x: 9, y: 2, color: "#9CA3AF" }, { x: 10, y: 2, color: "#9CA3AF" }, { x: 11, y: 2, color: "#9CA3AF" },
            { x: 6, y: 0, color: "#3B82F6" }, { x: 7, y: 0, color: "#3B82F6" }, { x: 8, y: 0, color: "#3B82F6" },
            { x: 6, y: 1, color: "#3B82F6" }, { x: 7, y: 1, color: "#BFDBFE" }, { x: 8, y: 1, color: "#3B82F6" },
            { x: 6, y: 2, color: "#3B82F6" }, { x: 7, y: 2, color: "#BFDBFE" }, { x: 8, y: 2, color: "#3B82F6" },
            { x: 6, y: 3, color: "#3B82F6" }, { x: 7, y: 3, color: "#BFDBFE" }, { x: 8, y: 3, color: "#3B82F6" },
            { x: 6, y: 4, color: "#3B82F6" }, { x: 7, y: 4, color: "#3B82F6" }, { x: 8, y: 4, color: "#3B82F6" },
        ])
    },
    {
        id: "ui_progress_empty",
        name: "Progress (0%)",
        category: "UI & Interface",
        width: 12,
        height: 4,
        data: createGrid(12, 4, [
            { x: 0, y: 0, color: "#4B5563" }, { x: 1, y: 0, color: "#4B5563" }, { x: 2, y: 0, color: "#4B5563" }, { x: 3, y: 0, color: "#4B5563" }, { x: 4, y: 0, color: "#4B5563" }, { x: 5, y: 0, color: "#4B5563" }, { x: 6, y: 0, color: "#4B5563" }, { x: 7, y: 0, color: "#4B5563" }, { x: 8, y: 0, color: "#4B5563" }, { x: 9, y: 0, color: "#4B5563" }, { x: 10, y: 0, color: "#4B5563" }, { x: 11, y: 0, color: "#4B5563" },
            { x: 0, y: 1, color: "#4B5563" }, { x: 1, y: 1, color: "#1F2937" }, { x: 2, y: 1, color: "#1F2937" }, { x: 3, y: 1, color: "#1F2937" }, { x: 4, y: 1, color: "#1F2937" }, { x: 5, y: 1, color: "#1F2937" }, { x: 6, y: 1, color: "#1F2937" }, { x: 7, y: 1, color: "#1F2937" }, { x: 8, y: 1, color: "#1F2937" }, { x: 9, y: 1, color: "#1F2937" }, { x: 10, y: 1, color: "#1F2937" }, { x: 11, y: 1, color: "#4B5563" },
            { x: 0, y: 2, color: "#4B5563" }, { x: 1, y: 2, color: "#1F2937" }, { x: 2, y: 2, color: "#1F2937" }, { x: 3, y: 2, color: "#1F2937" }, { x: 4, y: 2, color: "#1F2937" }, { x: 5, y: 2, color: "#1F2937" }, { x: 6, y: 2, color: "#1F2937" }, { x: 7, y: 2, color: "#1F2937" }, { x: 8, y: 2, color: "#1F2937" }, { x: 9, y: 2, color: "#1F2937" }, { x: 10, y: 2, color: "#1F2937" }, { x: 11, y: 2, color: "#4B5563" },
            { x: 0, y: 3, color: "#4B5563" }, { x: 1, y: 3, color: "#4B5563" }, { x: 2, y: 3, color: "#4B5563" }, { x: 3, y: 3, color: "#4B5563" }, { x: 4, y: 3, color: "#4B5563" }, { x: 5, y: 3, color: "#4B5563" }, { x: 6, y: 3, color: "#4B5563" }, { x: 7, y: 3, color: "#4B5563" }, { x: 8, y: 3, color: "#4B5563" }, { x: 9, y: 3, color: "#4B5563" }, { x: 10, y: 3, color: "#4B5563" }, { x: 11, y: 3, color: "#4B5563" },
        ])
    },
    {
        id: "ui_progress_full",
        name: "Progress (100%)",
        category: "UI & Interface",
        width: 12,
        height: 4,
        data: createGrid(12, 4, [
            { x: 0, y: 0, color: "#4B5563" }, { x: 1, y: 0, color: "#4B5563" }, { x: 2, y: 0, color: "#4B5563" }, { x: 3, y: 0, color: "#4B5563" }, { x: 4, y: 0, color: "#4B5563" }, { x: 5, y: 0, color: "#4B5563" }, { x: 6, y: 0, color: "#4B5563" }, { x: 7, y: 0, color: "#4B5563" }, { x: 8, y: 0, color: "#4B5563" }, { x: 9, y: 0, color: "#4B5563" }, { x: 10, y: 0, color: "#4B5563" }, { x: 11, y: 0, color: "#4B5563" },
            { x: 0, y: 1, color: "#4B5563" }, { x: 1, y: 1, color: "#10B981" }, { x: 2, y: 1, color: "#10B981" }, { x: 3, y: 1, color: "#10B981" }, { x: 4, y: 1, color: "#10B981" }, { x: 5, y: 1, color: "#10B981" }, { x: 6, y: 1, color: "#10B981" }, { x: 7, y: 1, color: "#10B981" }, { x: 8, y: 1, color: "#10B981" }, { x: 9, y: 1, color: "#10B981" }, { x: 10, y: 1, color: "#10B981" }, { x: 11, y: 1, color: "#4B5563" },
            { x: 0, y: 2, color: "#4B5563" }, { x: 1, y: 2, color: "#10B981" }, { x: 2, y: 2, color: "#10B981" }, { x: 3, y: 2, color: "#10B981" }, { x: 4, y: 2, color: "#10B981" }, { x: 5, y: 2, color: "#10B981" }, { x: 6, y: 2, color: "#10B981" }, { x: 7, y: 2, color: "#10B981" }, { x: 8, y: 2, color: "#10B981" }, { x: 9, y: 2, color: "#10B981" }, { x: 10, y: 2, color: "#10B981" }, { x: 11, y: 2, color: "#4B5563" },
            { x: 0, y: 3, color: "#4B5563" }, { x: 1, y: 3, color: "#4B5563" }, { x: 2, y: 3, color: "#4B5563" }, { x: 3, y: 3, color: "#4B5563" }, { x: 4, y: 3, color: "#4B5563" }, { x: 5, y: 3, color: "#4B5563" }, { x: 6, y: 3, color: "#4B5563" }, { x: 7, y: 3, color: "#4B5563" }, { x: 8, y: 3, color: "#4B5563" }, { x: 9, y: 3, color: "#4B5563" }, { x: 10, y: 3, color: "#4B5563" }, { x: 11, y: 3, color: "#4B5563" },
        ])
    },
    {
        id: "ui_input",
        name: "Input Field",
        category: "UI & Interface",
        width: 12,
        height: 5,
        data: createGrid(12, 5, [
            { x: 0, y: 0, color: "#9CA3AF" }, { x: 1, y: 0, color: "#9CA3AF" }, { x: 2, y: 0, color: "#9CA3AF" }, { x: 3, y: 0, color: "#9CA3AF" }, { x: 4, y: 0, color: "#9CA3AF" }, { x: 5, y: 0, color: "#9CA3AF" }, { x: 6, y: 0, color: "#9CA3AF" }, { x: 7, y: 0, color: "#9CA3AF" }, { x: 8, y: 0, color: "#9CA3AF" }, { x: 9, y: 0, color: "#9CA3AF" }, { x: 10, y: 0, color: "#9CA3AF" }, { x: 11, y: 0, color: "#9CA3AF" },
            { x: 0, y: 1, color: "#9CA3AF" }, { x: 1, y: 1, color: "#FFFFFF" }, { x: 2, y: 1, color: "#FFFFFF" }, { x: 3, y: 1, color: "#FFFFFF" }, { x: 4, y: 1, color: "#FFFFFF" }, { x: 5, y: 1, color: "#FFFFFF" }, { x: 6, y: 1, color: "#FFFFFF" }, { x: 7, y: 1, color: "#FFFFFF" }, { x: 8, y: 1, color: "#FFFFFF" }, { x: 9, y: 1, color: "#FFFFFF" }, { x: 10, y: 1, color: "#FFFFFF" }, { x: 11, y: 1, color: "#9CA3AF" },
            { x: 0, y: 2, color: "#9CA3AF" }, { x: 1, y: 2, color: "#FFFFFF" }, { x: 2, y: 2, color: "#000000" }, { x: 3, y: 2, color: "#FFFFFF" }, { x: 4, y: 2, color: "#FFFFFF" }, { x: 5, y: 2, color: "#FFFFFF" }, { x: 6, y: 2, color: "#FFFFFF" }, { x: 7, y: 2, color: "#FFFFFF" }, { x: 8, y: 2, color: "#FFFFFF" }, { x: 9, y: 2, color: "#FFFFFF" }, { x: 10, y: 2, color: "#FFFFFF" }, { x: 11, y: 2, color: "#9CA3AF" },
            { x: 0, y: 3, color: "#9CA3AF" }, { x: 1, y: 3, color: "#FFFFFF" }, { x: 2, y: 3, color: "#000000" }, { x: 3, y: 3, color: "#FFFFFF" }, { x: 4, y: 3, color: "#FFFFFF" }, { x: 5, y: 3, color: "#FFFFFF" }, { x: 6, y: 3, color: "#FFFFFF" }, { x: 7, y: 3, color: "#FFFFFF" }, { x: 8, y: 3, color: "#FFFFFF" }, { x: 9, y: 3, color: "#FFFFFF" }, { x: 10, y: 3, color: "#FFFFFF" }, { x: 11, y: 3, color: "#9CA3AF" },
            { x: 0, y: 4, color: "#9CA3AF" }, { x: 1, y: 4, color: "#9CA3AF" }, { x: 2, y: 4, color: "#9CA3AF" }, { x: 3, y: 4, color: "#9CA3AF" }, { x: 4, y: 4, color: "#9CA3AF" }, { x: 5, y: 4, color: "#9CA3AF" }, { x: 6, y: 4, color: "#9CA3AF" }, { x: 7, y: 4, color: "#9CA3AF" }, { x: 8, y: 4, color: "#9CA3AF" }, { x: 9, y: 4, color: "#9CA3AF" }, { x: 10, y: 4, color: "#9CA3AF" }, { x: 11, y: 4, color: "#9CA3AF" },
        ])
    },
    {
        id: "ui_scroll",
        name: "Scrollbar",
        category: "UI & Interface",
        width: 5,
        height: 10,
        data: createGrid(5, 10, [
            { x: 0, y: 0, color: "#E5E7EB" }, { x: 1, y: 0, color: "#E5E7EB" }, { x: 2, y: 0, color: "#E5E7EB" }, { x: 3, y: 0, color: "#E5E7EB" }, { x: 4, y: 0, color: "#E5E7EB" },
            { x: 0, y: 1, color: "#E5E7EB" }, { x: 1, y: 1, color: "#9CA3AF" }, { x: 2, y: 1, color: "#9CA3AF" }, { x: 3, y: 1, color: "#9CA3AF" }, { x: 4, y: 1, color: "#E5E7EB" },
            { x: 0, y: 2, color: "#E5E7EB" }, { x: 1, y: 2, color: "#9CA3AF" }, { x: 2, y: 2, color: "#9CA3AF" }, { x: 3, y: 2, color: "#9CA3AF" }, { x: 4, y: 2, color: "#E5E7EB" },
            { x: 0, y: 3, color: "#E5E7EB" }, { x: 1, y: 3, color: "#9CA3AF" }, { x: 2, y: 3, color: "#9CA3AF" }, { x: 3, y: 3, color: "#9CA3AF" }, { x: 4, y: 3, color: "#E5E7EB" },
            { x: 0, y: 4, color: "#E5E7EB" }, { x: 1, y: 4, color: "#9CA3AF" }, { x: 2, y: 4, color: "#9CA3AF" }, { x: 3, y: 4, color: "#9CA3AF" }, { x: 4, y: 4, color: "#E5E7EB" },
            { x: 0, y: 5, color: "#E5E7EB" }, { x: 1, y: 5, color: "#E5E7EB" }, { x: 2, y: 5, color: "#E5E7EB" }, { x: 3, y: 5, color: "#E5E7EB" }, { x: 4, y: 5, color: "#E5E7EB" },
            { x: 0, y: 6, color: "#E5E7EB" }, { x: 1, y: 6, color: "#E5E7EB" }, { x: 2, y: 6, color: "#E5E7EB" }, { x: 3, y: 6, color: "#E5E7EB" }, { x: 4, y: 6, color: "#E5E7EB" },
            { x: 0, y: 7, color: "#E5E7EB" }, { x: 1, y: 7, color: "#E5E7EB" }, { x: 2, y: 7, color: "#E5E7EB" }, { x: 3, y: 7, color: "#E5E7EB" }, { x: 4, y: 7, color: "#E5E7EB" },
            { x: 0, y: 8, color: "#E5E7EB" }, { x: 1, y: 8, color: "#E5E7EB" }, { x: 2, y: 8, color: "#E5E7EB" }, { x: 3, y: 8, color: "#E5E7EB" }, { x: 4, y: 8, color: "#E5E7EB" },
            { x: 0, y: 9, color: "#E5E7EB" }, { x: 1, y: 9, color: "#E5E7EB" }, { x: 2, y: 9, color: "#E5E7EB" }, { x: 3, y: 9, color: "#E5E7EB" }, { x: 4, y: 9, color: "#E5E7EB" },
        ])
    },


    // --- Game HUD ---
    {
        id: "hud_heart",
        name: "Heart",
        category: "Game HUD",
        width: 7,
        height: 6,
        data: createGrid(7, 6, [
            { x: 1, y: 0, color: "#EF4444" }, { x: 2, y: 0, color: "#EF4444" }, { x: 4, y: 0, color: "#EF4444" }, { x: 5, y: 0, color: "#EF4444" },
            { x: 0, y: 1, color: "#EF4444" }, { x: 1, y: 1, color: "#EF4444" }, { x: 2, y: 1, color: "#EF4444" }, { x: 3, y: 1, color: "#EF4444" }, { x: 4, y: 1, color: "#EF4444" }, { x: 5, y: 1, color: "#EF4444" }, { x: 6, y: 1, color: "#EF4444" },
            { x: 0, y: 2, color: "#EF4444" }, { x: 1, y: 2, color: "#EF4444" }, { x: 2, y: 2, color: "#FCA5A5" }, { x: 3, y: 2, color: "#EF4444" }, { x: 4, y: 2, color: "#EF4444" }, { x: 5, y: 2, color: "#EF4444" }, { x: 6, y: 2, color: "#EF4444" },
            { x: 1, y: 3, color: "#EF4444" }, { x: 2, y: 3, color: "#EF4444" }, { x: 3, y: 3, color: "#EF4444" }, { x: 4, y: 3, color: "#EF4444" }, { x: 5, y: 3, color: "#EF4444" },
            { x: 2, y: 4, color: "#EF4444" }, { x: 3, y: 4, color: "#EF4444" }, { x: 4, y: 4, color: "#EF4444" },
            { x: 3, y: 5, color: "#EF4444" },
        ])
    },
    {
        id: "hud_coin",
        name: "Coin",
        category: "Game HUD",
        width: 6,
        height: 6,
        data: createGrid(6, 6, [
            { x: 2, y: 0, color: "#D97706" }, { x: 3, y: 0, color: "#D97706" },
            { x: 1, y: 1, color: "#D97706" }, { x: 4, y: 1, color: "#D97706" },
            { x: 0, y: 2, color: "#D97706" }, { x: 2, y: 2, color: "#FCD34D" }, { x: 5, y: 2, color: "#D97706" },
            { x: 0, y: 3, color: "#D97706" }, { x: 2, y: 3, color: "#FCD34D" }, { x: 5, y: 3, color: "#D97706" },
            { x: 1, y: 4, color: "#D97706" }, { x: 4, y: 4, color: "#D97706" },
            { x: 2, y: 5, color: "#D97706" }, { x: 3, y: 5, color: "#D97706" },
        ])
    },
    {
        id: "hud_star",
        name: "Star",
        category: "Game HUD",
        width: 7,
        height: 7,
        data: createGrid(7, 7, [
            { x: 3, y: 0, color: "#EAB308" },
            { x: 2, y: 1, color: "#EAB308" }, { x: 3, y: 1, color: "#EAB308" }, { x: 4, y: 1, color: "#EAB308" },
            { x: 0, y: 2, color: "#EAB308" }, { x: 1, y: 2, color: "#EAB308" }, { x: 2, y: 2, color: "#EAB308" }, { x: 3, y: 2, color: "#EAB308" }, { x: 4, y: 2, color: "#EAB308" }, { x: 5, y: 2, color: "#EAB308" }, { x: 6, y: 2, color: "#EAB308" },
            { x: 1, y: 3, color: "#EAB308" }, { x: 2, y: 3, color: "#EAB308" }, { x: 3, y: 3, color: "#EAB308" }, { x: 4, y: 3, color: "#EAB308" }, { x: 5, y: 3, color: "#EAB308" },
            { x: 1, y: 4, color: "#EAB308" }, { x: 2, y: 4, color: "#EAB308" }, { x: 4, y: 4, color: "#EAB308" }, { x: 5, y: 4, color: "#EAB308" },
            { x: 0, y: 5, color: "#EAB308" }, { x: 1, y: 5, color: "#EAB308" }, { x: 5, y: 5, color: "#EAB308" }, { x: 6, y: 5, color: "#EAB308" },
        ])
    },
    {
        id: "hud_xp",
        name: "XP Bar Seg",
        category: "Game HUD",
        width: 8,
        height: 4,
        data: createGrid(8, 4, [
            { x: 0, y: 0, color: "#1F2937" }, { x: 1, y: 0, color: "#1F2937" }, { x: 2, y: 0, color: "#1F2937" }, { x: 3, y: 0, color: "#1F2937" }, { x: 4, y: 0, color: "#1F2937" }, { x: 5, y: 0, color: "#1F2937" }, { x: 6, y: 0, color: "#1F2937" }, { x: 7, y: 0, color: "#1F2937" },
            { x: 0, y: 1, color: "#1F2937" }, { x: 1, y: 1, color: "#3B82F6" }, { x: 2, y: 1, color: "#3B82F6" }, { x: 3, y: 1, color: "#3B82F6" }, { x: 4, y: 1, color: "#3B82F6" }, { x: 5, y: 1, color: "#3B82F6" }, { x: 6, y: 1, color: "#3B82F6" }, { x: 7, y: 1, color: "#1F2937" },
            { x: 0, y: 2, color: "#1F2937" }, { x: 1, y: 2, color: "#3B82F6" }, { x: 2, y: 2, color: "#60A5FA" }, { x: 3, y: 2, color: "#60A5FA" }, { x: 4, y: 2, color: "#60A5FA" }, { x: 5, y: 2, color: "#60A5FA" }, { x: 6, y: 2, color: "#3B82F6" }, { x: 7, y: 2, color: "#1F2937" },
            { x: 0, y: 3, color: "#1F2937" }, { x: 1, y: 3, color: "#1F2937" }, { x: 2, y: 3, color: "#1F2937" }, { x: 3, y: 3, color: "#1F2937" }, { x: 4, y: 3, color: "#1F2937" }, { x: 5, y: 3, color: "#1F2937" }, { x: 6, y: 3, color: "#1F2937" }, { x: 7, y: 3, color: "#1F2937" },
        ])
    },
    {
        id: "hud_timer",
        name: "Timer",
        category: "Game HUD",
        width: 7,
        height: 7,
        data: createGrid(7, 7, [
            { x: 2, y: 0, color: "#374151" }, { x: 3, y: 0, color: "#374151" }, { x: 4, y: 0, color: "#374151" },
            { x: 1, y: 1, color: "#374151" }, { x: 2, y: 1, color: "#F9FAFB" }, { x: 3, y: 1, color: "#F9FAFB" }, { x: 4, y: 1, color: "#F9FAFB" }, { x: 5, y: 1, color: "#374151" },
            { x: 0, y: 2, color: "#374151" }, { x: 1, y: 2, color: "#F9FAFB" }, { x: 2, y: 2, color: "#F9FAFB" }, { x: 3, y: 2, color: "#374151" }, { x: 5, y: 2, color: "#F9FAFB" }, { x: 6, y: 2, color: "#374151" },
            { x: 0, y: 3, color: "#374151" }, { x: 1, y: 3, color: "#F9FAFB" }, { x: 2, y: 3, color: "#F9FAFB" }, { x: 3, y: 3, color: "#374151" }, { x: 5, y: 3, color: "#F9FAFB" }, { x: 6, y: 3, color: "#374151" },
            { x: 0, y: 4, color: "#374151" }, { x: 1, y: 4, color: "#F9FAFB" }, { x: 2, y: 4, color: "#F9FAFB" }, { x: 3, y: 4, color: "#F9FAFB" }, { x: 5, y: 4, color: "#F9FAFB" }, { x: 6, y: 4, color: "#374151" },
            { x: 1, y: 5, color: "#374151" }, { x: 5, y: 5, color: "#374151" },
            { x: 2, y: 6, color: "#374151" }, { x: 3, y: 6, color: "#374151" }, { x: 4, y: 6, color: "#374151" },
        ])
    },
    {
        id: "hud_pause",
        name: "Pause",
        category: "Game HUD",
        width: 7,
        height: 7,
        data: createGrid(7, 7, [
            { x: 1, y: 0, color: "#F3F4F6" }, { x: 2, y: 0, color: "#F3F4F6" }, { x: 4, y: 0, color: "#F3F4F6" }, { x: 5, y: 0, color: "#F3F4F6" },
            { x: 1, y: 1, color: "#F3F4F6" }, { x: 2, y: 1, color: "#F3F4F6" }, { x: 4, y: 1, color: "#F3F4F6" }, { x: 5, y: 1, color: "#F3F4F6" },
            { x: 1, y: 2, color: "#F3F4F6" }, { x: 2, y: 2, color: "#F3F4F6" }, { x: 4, y: 2, color: "#F3F4F6" }, { x: 5, y: 2, color: "#F3F4F6" },
            { x: 1, y: 3, color: "#F3F4F6" }, { x: 2, y: 3, color: "#F3F4F6" }, { x: 4, y: 3, color: "#F3F4F6" }, { x: 5, y: 3, color: "#F3F4F6" },
            { x: 1, y: 4, color: "#F3F4F6" }, { x: 2, y: 4, color: "#F3F4F6" }, { x: 4, y: 4, color: "#F3F4F6" }, { x: 5, y: 4, color: "#F3F4F6" },
            { x: 1, y: 5, color: "#F3F4F6" }, { x: 2, y: 5, color: "#F3F4F6" }, { x: 4, y: 5, color: "#F3F4F6" }, { x: 5, y: 5, color: "#F3F4F6" },
            { x: 1, y: 6, color: "#F3F4F6" }, { x: 2, y: 6, color: "#F3F4F6" }, { x: 4, y: 6, color: "#F3F4F6" }, { x: 5, y: 6, color: "#F3F4F6" },
        ])
    },
    {
        id: "hud_play",
        name: "Play",
        category: "Game HUD",
        width: 7,
        height: 7,
        data: createGrid(7, 7, [
            { x: 1, y: 0, color: "#22C55E" },
            { x: 1, y: 1, color: "#22C55E" }, { x: 2, y: 1, color: "#22C55E" },
            { x: 1, y: 2, color: "#22C55E" }, { x: 2, y: 2, color: "#22C55E" }, { x: 3, y: 2, color: "#22C55E" },
            { x: 1, y: 3, color: "#22C55E" }, { x: 2, y: 3, color: "#22C55E" }, { x: 3, y: 3, color: "#22C55E" }, { x: 4, y: 3, color: "#22C55E" },
            { x: 1, y: 4, color: "#22C55E" }, { x: 2, y: 4, color: "#22C55E" }, { x: 3, y: 4, color: "#22C55E" },
            { x: 1, y: 5, color: "#22C55E" }, { x: 2, y: 5, color: "#22C55E" },
            { x: 1, y: 6, color: "#22C55E" },
        ])
    },
    {
        id: "hud_slot",
        name: "Inv. Slot",
        category: "Game HUD",
        width: 8,
        height: 8,
        data: createGrid(8, 8, [
            { x: 0, y: 0, color: "#9CA3AF" }, { x: 1, y: 0, color: "#9CA3AF" }, { x: 2, y: 0, color: "#9CA3AF" }, { x: 3, y: 0, color: "#9CA3AF" }, { x: 4, y: 0, color: "#9CA3AF" }, { x: 5, y: 0, color: "#9CA3AF" }, { x: 6, y: 0, color: "#9CA3AF" }, { x: 7, y: 0, color: "#9CA3AF" },
            { x: 0, y: 1, color: "#9CA3AF" }, { x: 1, y: 1, color: "#374151" }, { x: 2, y: 1, color: "#374151" }, { x: 3, y: 1, color: "#374151" }, { x: 4, y: 1, color: "#374151" }, { x: 5, y: 1, color: "#374151" }, { x: 6, y: 1, color: "#374151" }, { x: 7, y: 1, color: "#9CA3AF" },
            { x: 0, y: 2, color: "#9CA3AF" }, { x: 1, y: 2, color: "#374151" }, { x: 2, y: 2, color: "#1F2937" }, { x: 3, y: 2, color: "#1F2937" }, { x: 4, y: 2, color: "#1F2937" }, { x: 5, y: 2, color: "#1F2937" }, { x: 6, y: 2, color: "#374151" }, { x: 7, y: 2, color: "#9CA3AF" },
            { x: 0, y: 3, color: "#9CA3AF" }, { x: 1, y: 3, color: "#374151" }, { x: 2, y: 3, color: "#1F2937" }, { x: 3, y: 3, color: "#1F2937" }, { x: 4, y: 3, color: "#1F2937" }, { x: 5, y: 3, color: "#1F2937" }, { x: 6, y: 3, color: "#374151" }, { x: 7, y: 3, color: "#9CA3AF" },
            { x: 0, y: 4, color: "#9CA3AF" }, { x: 1, y: 4, color: "#374151" }, { x: 2, y: 4, color: "#1F2937" }, { x: 3, y: 4, color: "#1F2937" }, { x: 4, y: 4, color: "#1F2937" }, { x: 5, y: 4, color: "#1F2937" }, { x: 6, y: 4, color: "#374151" }, { x: 7, y: 4, color: "#9CA3AF" },
            { x: 0, y: 5, color: "#9CA3AF" }, { x: 1, y: 5, color: "#374151" }, { x: 2, y: 5, color: "#1F2937" }, { x: 3, y: 5, color: "#1F2937" }, { x: 4, y: 5, color: "#1F2937" }, { x: 5, y: 5, color: "#1F2937" }, { x: 6, y: 5, color: "#374151" }, { x: 7, y: 5, color: "#9CA3AF" },
            { x: 0, y: 6, color: "#9CA3AF" }, { x: 1, y: 6, color: "#374151" }, { x: 2, y: 6, color: "#374151" }, { x: 3, y: 6, color: "#374151" }, { x: 4, y: 6, color: "#374151" }, { x: 5, y: 6, color: "#374151" }, { x: 6, y: 6, color: "#374151" }, { x: 7, y: 6, color: "#9CA3AF" },
            { x: 0, y: 7, color: "#9CA3AF" }, { x: 1, y: 7, color: "#9CA3AF" }, { x: 2, y: 7, color: "#9CA3AF" }, { x: 3, y: 7, color: "#9CA3AF" }, { x: 4, y: 7, color: "#9CA3AF" }, { x: 5, y: 7, color: "#9CA3AF" }, { x: 6, y: 7, color: "#9CA3AF" }, { x: 7, y: 7, color: "#9CA3AF" },
        ])
    },
    // --- Environment ---
    {
        id: "env_ground",
        name: "Ground Tile",
        category: "Environment",
        width: 8,
        height: 8,
        data: createGrid(8, 8, [
            { x: 0, y: 0, color: "#10B981" }, { x: 1, y: 0, color: "#10B981" }, { x: 2, y: 0, color: "#10B981" }, { x: 3, y: 0, color: "#10B981" }, { x: 4, y: 0, color: "#10B981" }, { x: 5, y: 0, color: "#10B981" }, { x: 6, y: 0, color: "#10B981" }, { x: 7, y: 0, color: "#10B981" },
            { x: 0, y: 1, color: "#10B981" }, { x: 1, y: 1, color: "#059669" }, { x: 2, y: 1, color: "#10B981" }, { x: 3, y: 1, color: "#059669" }, { x: 4, y: 1, color: "#10B981" }, { x: 5, y: 1, color: "#059669" }, { x: 6, y: 1, color: "#10B981" }, { x: 7, y: 1, color: "#059669" },
            { x: 0, y: 2, color: "#78350F" }, { x: 1, y: 2, color: "#78350F" }, { x: 2, y: 2, color: "#78350F" }, { x: 3, y: 2, color: "#78350F" }, { x: 4, y: 2, color: "#78350F" }, { x: 5, y: 2, color: "#78350F" }, { x: 6, y: 2, color: "#78350F" }, { x: 7, y: 2, color: "#78350F" },
            { x: 0, y: 3, color: "#92400E" }, { x: 1, y: 3, color: "#78350F" }, { x: 2, y: 3, color: "#78350F" }, { x: 3, y: 3, color: "#92400E" }, { x: 4, y: 3, color: "#92400E" }, { x: 5, y: 3, color: "#78350F" }, { x: 6, y: 3, color: "#78350F" }, { x: 7, y: 3, color: "#92400E" },
            { x: 0, y: 4, color: "#78350F" }, { x: 1, y: 4, color: "#92400E" }, { x: 2, y: 4, color: "#92400E" }, { x: 3, y: 4, color: "#78350F" }, { x: 4, y: 4, color: "#78350F" }, { x: 5, y: 4, color: "#92400E" }, { x: 6, y: 4, color: "#92400E" }, { x: 7, y: 4, color: "#78350F" },
            { x: 0, y: 5, color: "#78350F" }, { x: 1, y: 5, color: "#78350F" }, { x: 2, y: 5, color: "#92400E" }, { x: 3, y: 5, color: "#92400E" }, { x: 4, y: 5, color: "#92400E" }, { x: 5, y: 5, color: "#92400E" }, { x: 6, y: 5, color: "#78350F" }, { x: 7, y: 5, color: "#78350F" },
            { x: 0, y: 6, color: "#5D2606" }, { x: 1, y: 6, color: "#78350F" }, { x: 2, y: 6, color: "#78350F" }, { x: 3, y: 6, color: "#78350F" }, { x: 4, y: 6, color: "#78350F" }, { x: 5, y: 6, color: "#78350F" }, { x: 6, y: 6, color: "#78350F" }, { x: 7, y: 6, color: "#5D2606" },
            { x: 0, y: 7, color: "#451A03" }, { x: 1, y: 7, color: "#5D2606" }, { x: 2, y: 7, color: "#5D2606" }, { x: 3, y: 7, color: "#5D2606" }, { x: 4, y: 7, color: "#5D2606" }, { x: 5, y: 7, color: "#5D2606" }, { x: 6, y: 7, color: "#5D2606" }, { x: 7, y: 7, color: "#451A03" },
        ])
    },
    {
        id: "env_water",
        name: "Water Tile",
        category: "Environment",
        width: 8,
        height: 8,
        data: createGrid(8, 8, [
            { x: 0, y: 0, color: "#3B82F6" }, { x: 1, y: 0, color: "#3B82F6" }, { x: 2, y: 0, color: "#3B82F6" }, { x: 3, y: 0, color: "#3B82F6" }, { x: 4, y: 0, color: "#3B82F6" }, { x: 5, y: 0, color: "#3B82F6" }, { x: 6, y: 0, color: "#3B82F6" }, { x: 7, y: 0, color: "#3B82F6" },
            { x: 0, y: 1, color: "#3B82F6" }, { x: 1, y: 1, color: "#60A5FA" }, { x: 2, y: 1, color: "#60A5FA" }, { x: 3, y: 1, color: "#3B82F6" }, { x: 4, y: 1, color: "#3B82F6" }, { x: 5, y: 1, color: "#60A5FA" }, { x: 6, y: 1, color: "#60A5FA" }, { x: 7, y: 1, color: "#3B82F6" },
            { x: 0, y: 2, color: "#3B82F6" }, { x: 1, y: 2, color: "#3B82F6" }, { x: 2, y: 2, color: "#3B82F6" }, { x: 3, y: 2, color: "#60A5FA" }, { x: 4, y: 2, color: "#60A5FA" }, { x: 5, y: 2, color: "#3B82F6" }, { x: 6, y: 2, color: "#3B82F6" }, { x: 7, y: 2, color: "#3B82F6" },
            { x: 0, y: 3, color: "#2563EB" }, { x: 1, y: 3, color: "#3B82F6" }, { x: 2, y: 3, color: "#3B82F6" }, { x: 3, y: 3, color: "#3B82F6" }, { x: 4, y: 3, color: "#3B82F6" }, { x: 5, y: 3, color: "#3B82F6" }, { x: 6, y: 3, color: "#3B82F6" }, { x: 7, y: 3, color: "#2563EB" },
            { x: 0, y: 4, color: "#2563EB" }, { x: 1, y: 4, color: "#2563EB" }, { x: 2, y: 4, color: "#2563EB" }, { x: 3, y: 4, color: "#2563EB" }, { x: 4, y: 4, color: "#2563EB" }, { x: 5, y: 4, color: "#2563EB" }, { x: 6, y: 4, color: "#2563EB" }, { x: 7, y: 4, color: "#2563EB" },
            { x: 0, y: 5, color: "#2563EB" }, { x: 1, y: 5, color: "#3B82F6" }, { x: 2, y: 5, color: "#3B82F6" }, { x: 3, y: 5, color: "#2563EB" }, { x: 4, y: 5, color: "#2563EB" }, { x: 5, y: 5, color: "#3B82F6" }, { x: 6, y: 5, color: "#3B82F6" }, { x: 7, y: 5, color: "#2563EB" },
            { x: 0, y: 6, color: "#1D4ED8" }, { x: 1, y: 6, color: "#1D4ED8" }, { x: 2, y: 6, color: "#1D4ED8" }, { x: 3, y: 6, color: "#1D4ED8" }, { x: 4, y: 6, color: "#1D4ED8" }, { x: 5, y: 6, color: "#1D4ED8" }, { x: 6, y: 6, color: "#1D4ED8" }, { x: 7, y: 6, color: "#1D4ED8" },
            { x: 0, y: 7, color: "#1E3A8A" }, { x: 1, y: 7, color: "#1D4ED8" }, { x: 2, y: 7, color: "#1D4ED8" }, { x: 3, y: 7, color: "#1D4ED8" }, { x: 4, y: 7, color: "#1D4ED8" }, { x: 5, y: 7, color: "#1D4ED8" }, { x: 6, y: 7, color: "#1D4ED8" }, { x: 7, y: 7, color: "#1E3A8A" },
        ])
    },
    {
        id: "env_wall",
        name: "Brick Wall",
        category: "Environment",
        width: 8,
        height: 8,
        data: createGrid(8, 8, [
            { x: 0, y: 0, color: "#9CA3AF" }, { x: 1, y: 0, color: "#9CA3AF" }, { x: 2, y: 0, color: "#9CA3AF" }, { x: 3, y: 0, color: "#4B5563" }, { x: 4, y: 0, color: "#9CA3AF" }, { x: 5, y: 0, color: "#9CA3AF" }, { x: 6, y: 0, color: "#9CA3AF" }, { x: 7, y: 0, color: "#4B5563" },
            { x: 0, y: 1, color: "#9CA3AF" }, { x: 1, y: 1, color: "#D1D5DB" }, { x: 2, y: 1, color: "#9CA3AF" }, { x: 3, y: 1, color: "#4B5563" }, { x: 4, y: 1, color: "#9CA3AF" }, { x: 5, y: 1, color: "#D1D5DB" }, { x: 6, y: 1, color: "#9CA3AF" }, { x: 7, y: 1, color: "#4B5563" },
            { x: 0, y: 2, color: "#9CA3AF" }, { x: 1, y: 2, color: "#9CA3AF" }, { x: 2, y: 2, color: "#9CA3AF" }, { x: 3, y: 2, color: "#4B5563" }, { x: 4, y: 2, color: "#9CA3AF" }, { x: 5, y: 2, color: "#9CA3AF" }, { x: 6, y: 2, color: "#9CA3AF" }, { x: 7, y: 2, color: "#4B5563" },
            { x: 0, y: 3, color: "#4B5563" }, { x: 1, y: 3, color: "#4B5563" }, { x: 2, y: 3, color: "#4B5563" }, { x: 3, y: 3, color: "#4B5563" }, { x: 4, y: 3, color: "#4B5563" }, { x: 5, y: 3, color: "#4B5563" }, { x: 6, y: 3, color: "#4B5563" }, { x: 7, y: 3, color: "#4B5563" },
            { x: 0, y: 4, color: "#4B5563" }, { x: 1, y: 4, color: "#9CA3AF" }, { x: 2, y: 4, color: "#9CA3AF" }, { x: 3, y: 4, color: "#9CA3AF" }, { x: 4, y: 4, color: "#4B5563" }, { x: 5, y: 4, color: "#9CA3AF" }, { x: 6, y: 4, color: "#9CA3AF" }, { x: 7, y: 4, color: "#9CA3AF" },
            { x: 0, y: 5, color: "#4B5563" }, { x: 1, y: 5, color: "#9CA3AF" }, { x: 2, y: 5, color: "#D1D5DB" }, { x: 3, y: 5, color: "#9CA3AF" }, { x: 4, y: 5, color: "#4B5563" }, { x: 5, y: 5, color: "#9CA3AF" }, { x: 6, y: 5, color: "#D1D5DB" }, { x: 7, y: 5, color: "#9CA3AF" },
            { x: 0, y: 6, color: "#4B5563" }, { x: 1, y: 6, color: "#9CA3AF" }, { x: 2, y: 6, color: "#9CA3AF" }, { x: 3, y: 6, color: "#9CA3AF" }, { x: 4, y: 6, color: "#4B5563" }, { x: 5, y: 6, color: "#9CA3AF" }, { x: 6, y: 6, color: "#9CA3AF" }, { x: 7, y: 6, color: "#9CA3AF" },
            { x: 0, y: 7, color: "#4B5563" }, { x: 1, y: 7, color: "#4B5563" }, { x: 2, y: 7, color: "#4B5563" }, { x: 3, y: 7, color: "#4B5563" }, { x: 4, y: 7, color: "#4B5563" }, { x: 5, y: 7, color: "#4B5563" }, { x: 6, y: 7, color: "#4B5563" }, { x: 7, y: 7, color: "#4B5563" },
        ])
    },
    {
        id: "env_door",
        name: "Door Frame",
        category: "Environment",
        width: 8,
        height: 8,
        data: createGrid(8, 8, [
            { x: 0, y: 0, color: "#78350F" }, { x: 1, y: 0, color: "#78350F" }, { x: 2, y: 0, color: "#78350F" }, { x: 3, y: 0, color: "#78350F" }, { x: 4, y: 0, color: "#78350F" }, { x: 5, y: 0, color: "#78350F" }, { x: 6, y: 0, color: "#78350F" }, { x: 7, y: 0, color: "#78350F" },
            { x: 0, y: 1, color: "#78350F" }, { x: 1, y: 1, color: "#92400E" }, { x: 2, y: 1, color: "#92400E" }, { x: 3, y: 1, color: "#92400E" }, { x: 4, y: 1, color: "#92400E" }, { x: 5, y: 1, color: "#92400E" }, { x: 6, y: 1, color: "#92400E" }, { x: 7, y: 1, color: "#78350F" },
            { x: 0, y: 2, color: "#78350F" }, { x: 1, y: 2, color: "#92400E" }, { x: 2, y: 2, color: "#451A03" }, { x: 3, y: 2, color: "#5D2606" }, { x: 4, y: 2, color: "#5D2606" }, { x: 5, y: 2, color: "#5D2606" }, { x: 6, y: 2, color: "#92400E" }, { x: 7, y: 2, color: "#78350F" },
            { x: 0, y: 3, color: "#78350F" }, { x: 1, y: 3, color: "#92400E" }, { x: 2, y: 3, color: "#451A03" }, { x: 3, y: 3, color: "#5D2606" }, { x: 4, y: 3, color: "#5D2606" }, { x: 5, y: 3, color: "#5D2606" }, { x: 6, y: 3, color: "#92400E" }, { x: 7, y: 3, color: "#78350F" },
            { x: 0, y: 4, color: "#78350F" }, { x: 1, y: 4, color: "#92400E" }, { x: 2, y: 4, color: "#451A03" }, { x: 3, y: 4, color: "#5D2606" }, { x: 4, y: 4, color: "#FCD34D" }, { x: 5, y: 4, color: "#5D2606" }, { x: 6, y: 4, color: "#92400E" }, { x: 7, y: 4, color: "#78350F" },
            { x: 0, y: 5, color: "#78350F" }, { x: 1, y: 5, color: "#92400E" }, { x: 2, y: 5, color: "#451A03" }, { x: 3, y: 5, color: "#5D2606" }, { x: 4, y: 5, color: "#5D2606" }, { x: 5, y: 5, color: "#5D2606" }, { x: 6, y: 5, color: "#92400E" }, { x: 7, y: 5, color: "#78350F" },
            { x: 0, y: 6, color: "#78350F" }, { x: 1, y: 6, color: "#92400E" }, { x: 2, y: 6, color: "#451A03" }, { x: 3, y: 6, color: "#5D2606" }, { x: 4, y: 6, color: "#5D2606" }, { x: 5, y: 6, color: "#5D2606" }, { x: 6, y: 6, color: "#92400E" }, { x: 7, y: 6, color: "#78350F" },
            { x: 0, y: 7, color: "#78350F" }, { x: 1, y: 7, color: "#92400E" }, { x: 2, y: 7, color: "#451A03" }, { x: 3, y: 7, color: "#5D2606" }, { x: 4, y: 7, color: "#5D2606" }, { x: 5, y: 7, color: "#5D2606" }, { x: 6, y: 7, color: "#92400E" }, { x: 7, y: 7, color: "#78350F" },
        ])
    },

    // --- Characters ---
    {
        id: "char_smile",
        name: "Smile",
        category: "Characters",
        width: 7,
        height: 7,
        data: createGrid(7, 7, [
            { x: 2, y: 0, color: "#FACC15" }, { x: 3, y: 0, color: "#FACC15" }, { x: 4, y: 0, color: "#FACC15" },
            { x: 1, y: 1, color: "#FACC15" }, { x: 5, y: 1, color: "#FACC15" },
            { x: 0, y: 2, color: "#FACC15" }, { x: 2, y: 2, color: "#000000" }, { x: 4, y: 2, color: "#000000" }, { x: 6, y: 2, color: "#FACC15" },
            { x: 0, y: 3, color: "#FACC15" }, { x: 6, y: 3, color: "#FACC15" },
            { x: 0, y: 4, color: "#FACC15" }, { x: 2, y: 4, color: "#000000" }, { x: 4, y: 4, color: "#000000" }, { x: 6, y: 4, color: "#FACC15" },
            { x: 1, y: 5, color: "#FACC15" }, { x: 3, y: 5, color: "#000000" }, { x: 5, y: 5, color: "#FACC15" },
            { x: 2, y: 6, color: "#FACC15" }, { x: 3, y: 6, color: "#FACC15" }, { x: 4, y: 6, color: "#FACC15" },
        ])
    },
    {
        id: "char_ghost",
        name: "Ghost",
        category: "Characters",
        width: 8,
        height: 8,
        data: createGrid(8, 8, [
            { x: 2, y: 0, color: "#F3F4F6" }, { x: 3, y: 0, color: "#F3F4F6" }, { x: 4, y: 0, color: "#F3F4F6" }, { x: 5, y: 0, color: "#F3F4F6" },
            { x: 1, y: 1, color: "#F3F4F6" }, { x: 6, y: 1, color: "#F3F4F6" },
            { x: 0, y: 2, color: "#F3F4F6" }, { x: 2, y: 2, color: "#000000" }, { x: 5, y: 2, color: "#000000" }, { x: 7, y: 2, color: "#F3F4F6" },
            { x: 0, y: 3, color: "#F3F4F6" }, { x: 7, y: 3, color: "#F3F4F6" },
            { x: 0, y: 4, color: "#F3F4F6" }, { x: 7, y: 4, color: "#F3F4F6" },
            { x: 0, y: 5, color: "#F3F4F6" }, { x: 7, y: 5, color: "#F3F4F6" },
            { x: 0, y: 6, color: "#F3F4F6" }, { x: 2, y: 6, color: "#F3F4F6" }, { x: 3, y: 6, color: "#F3F4F6" }, { x: 4, y: 6, color: "#F3F4F6" }, { x: 5, y: 6, color: "#F3F4F6" }, { x: 7, y: 6, color: "#F3F4F6" },
            { x: 0, y: 7, color: "#F3F4F6" }, { x: 2, y: 7, color: "#F3F4F6" }, { x: 5, y: 7, color: "#F3F4F6" }, { x: 7, y: 7, color: "#F3F4F6" },
        ])
    },
    {
        id: "char_eye_open",
        name: "Eye (Open)",
        category: "Characters",
        width: 6,
        height: 5,
        data: createGrid(6, 5, [
            { x: 1, y: 0, color: "#000000" }, { x: 2, y: 0, color: "#000000" }, { x: 3, y: 0, color: "#000000" }, { x: 4, y: 0, color: "#000000" },
            { x: 0, y: 1, color: "#000000" }, { x: 1, y: 1, color: "#FFFFFF" }, { x: 2, y: 1, color: "#FFFFFF" }, { x: 3, y: 1, color: "#FFFFFF" }, { x: 4, y: 1, color: "#FFFFFF" }, { x: 5, y: 1, color: "#000000" },
            { x: 0, y: 2, color: "#000000" }, { x: 1, y: 2, color: "#FFFFFF" }, { x: 2, y: 2, color: "#3B82F6" }, { x: 3, y: 2, color: "#3B82F6" }, { x: 4, y: 2, color: "#FFFFFF" }, { x: 5, y: 2, color: "#000000" },
            { x: 0, y: 3, color: "#000000" }, { x: 1, y: 3, color: "#FFFFFF" }, { x: 2, y: 3, color: "#FFFFFF" }, { x: 3, y: 3, color: "#FFFFFF" }, { x: 4, y: 3, color: "#FFFFFF" }, { x: 5, y: 3, color: "#000000" },
            { x: 1, y: 4, color: "#000000" }, { x: 2, y: 4, color: "#000000" }, { x: 3, y: 4, color: "#000000" }, { x: 4, y: 4, color: "#000000" },
        ])
    },
    {
        id: "fx_spark",
        name: "Hit Spark",
        category: "Effects",
        width: 7,
        height: 7,
        data: createGrid(7, 7, [
            { x: 0, y: 0, color: "#FCD34D" }, { x: 6, y: 0, color: "#FCD34D" },
            { x: 3, y: 1, color: "#FCD34D" },
            { x: 2, y: 2, color: "#FCD34D" }, { x: 4, y: 2, color: "#FCD34D" },
            { x: 1, y: 3, color: "#FCD34D" }, { x: 5, y: 3, color: "#FCD34D" },
            { x: 2, y: 4, color: "#FCD34D" }, { x: 4, y: 4, color: "#FCD34D" },
            { x: 3, y: 5, color: "#FCD34D" },
            { x: 0, y: 6, color: "#FCD34D" }, { x: 6, y: 6, color: "#FCD34D" },
        ])
    },
    {
        id: "fx_smoke",
        name: "Dust Puff",
        category: "Effects",
        width: 7,
        height: 7,
        data: createGrid(7, 7, [
            { x: 2, y: 1, color: "#E5E7EB" }, { x: 3, y: 1, color: "#E5E7EB" }, { x: 4, y: 1, color: "#E5E7EB" },
            { x: 1, y: 2, color: "#E5E7EB" }, { x: 5, y: 2, color: "#E5E7EB" },
            { x: 0, y: 3, color: "#E5E7EB" }, { x: 2, y: 3, color: "#D1D5DB" }, { x: 6, y: 3, color: "#E5E7EB" },
            { x: 1, y: 4, color: "#E5E7EB" }, { x: 5, y: 4, color: "#E5E7EB" },
            { x: 2, y: 5, color: "#E5E7EB" }, { x: 3, y: 5, color: "#E5E7EB" }, { x: 4, y: 5, color: "#E5E7EB" },
        ])
    },

    {
        id: "arc_logo",
        name: "Arc Logo",
        category: "Arc",
        width: 24,
        height: 24,
        data: createGrid(24, 24, [
            { x: 9, y: 4, color: "#F0F3F7" }, { x: 10, y: 4, color: "#EFF2F6" }, { x: 11, y: 4, color: "#EDF1F5" }, { x: 12, y: 4, color: "#EBEFF4" }, { x: 13, y: 4, color: "#EAEEF3" }, { x: 14, y: 4, color: "#E8EDF2" }, { x: 8, y: 5, color: "#EEF2F6" }, { x: 9, y: 5, color: "#EDF0F5" },
            { x: 10, y: 5, color: "#EBEFF4" }, { x: 11, y: 5, color: "#EAEEF3" }, { x: 12, y: 5, color: "#E8ECF2" }, { x: 13, y: 5, color: "#E6EBF1" }, { x: 14, y: 5, color: "#E5EAF0" }, { x: 15, y: 5, color: "#E3E9EF" }, { x: 8, y: 6, color: "#EBEFF4" }, { x: 9, y: 6, color: "#E9EEF3" },
            { x: 10, y: 6, color: "#E8ECF2" }, { x: 11, y: 6, color: "#E6EBF0" }, { x: 12, y: 6, color: "#E5EAEF" }, { x: 13, y: 6, color: "#E3E8EE" }, { x: 14, y: 6, color: "#E1E7ED" }, { x: 15, y: 6, color: "#E0E6EC" }, { x: 7, y: 7, color: "#E9EDF2" }, { x: 8, y: 7, color: "#E7ECF1" },
            { x: 9, y: 7, color: "#E6EBF0" }, { x: 10, y: 7, color: "#E4E9EF" }, { x: 13, y: 7, color: "#DFE5EC" }, { x: 14, y: 7, color: "#DEE4EB" }, { x: 15, y: 7, color: "#DCE3EA" }, { x: 16, y: 7, color: "#DBE2E9" }, { x: 7, y: 8, color: "#E5EAF0" }, { x: 8, y: 8, color: "#E4E9EF" },
            { x: 9, y: 8, color: "#E2E8EE" }, { x: 13, y: 8, color: "#DCE3EA" }, { x: 14, y: 8, color: "#DAE1E9" }, { x: 15, y: 8, color: "#D9E0E8" }, { x: 16, y: 8, color: "#D7DFE7" }, { x: 7, y: 9, color: "#E2E8EE" }, { x: 8, y: 9, color: "#E0E6ED" }, { x: 9, y: 9, color: "#DFE5EC" },
            { x: 14, y: 9, color: "#D7DFE7" }, { x: 15, y: 9, color: "#D5DDE6" }, { x: 16, y: 9, color: "#D4DCE5" }, { x: 6, y: 10, color: "#E0E6ED" }, { x: 7, y: 10, color: "#DFE5EC" }, { x: 8, y: 10, color: "#DDE3EB" }, { x: 9, y: 10, color: "#DBE2E9" }, { x: 14, y: 10, color: "#D4DCE4" },
            { x: 15, y: 10, color: "#D2DAE3" }, { x: 16, y: 10, color: "#D0D9E2" }, { x: 17, y: 10, color: "#CFD8E1" }, { x: 6, y: 11, color: "#DDE3EA" }, { x: 7, y: 11, color: "#DBE2E9" }, { x: 8, y: 11, color: "#DAE1E8" }, { x: 9, y: 11, color: "#D8DFE7" }, { x: 14, y: 11, color: "#D0D9E2" },
            { x: 15, y: 11, color: "#CFD8E1" }, { x: 16, y: 11, color: "#CDD6E0" }, { x: 17, y: 11, color: "#CBD5DF" }, { x: 6, y: 12, color: "#D9E0E8" }, { x: 7, y: 12, color: "#D8DFE7" }, { x: 8, y: 12, color: "#D6DEE6" }, { x: 14, y: 12, color: "#CDD6E0" }, { x: 15, y: 12, color: "#CBD5DF" },
            { x: 16, y: 12, color: "#C9D3DE" }, { x: 17, y: 12, color: "#C8D2DD" }, { x: 6, y: 13, color: "#D6DEE6" }, { x: 7, y: 13, color: "#D4DCE5" }, { x: 8, y: 13, color: "#D3DBE4" }, { x: 15, y: 13, color: "#C8D2DD" }, { x: 16, y: 13, color: "#C6D1DB" }, { x: 17, y: 13, color: "#C4CFDA" },
            { x: 5, y: 14, color: "#D4DCE5" }, { x: 6, y: 14, color: "#D2DBE4" }, { x: 7, y: 14, color: "#D1D9E2" }, { x: 8, y: 14, color: "#CFD8E1" }, { x: 10, y: 14, color: "#CCD5DF" }, { x: 11, y: 14, color: "#CAD4DE" }, { x: 12, y: 14, color: "#C9D3DD" }, { x: 13, y: 14, color: "#C7D2DC" },
            { x: 14, y: 14, color: "#C6D0DB" }, { x: 15, y: 14, color: "#C4CFDA" }, { x: 16, y: 14, color: "#C3CED9" }, { x: 17, y: 14, color: "#C1CCD8" }, { x: 18, y: 14, color: "#BFCBD7" }, { x: 5, y: 15, color: "#D0D9E2" }, { x: 6, y: 15, color: "#CFD8E1" }, { x: 7, y: 15, color: "#CDD7E0" },
            { x: 8, y: 15, color: "#CCD5DF" }, { x: 10, y: 15, color: "#C9D3DD" }, { x: 11, y: 15, color: "#C7D1DC" }, { x: 12, y: 15, color: "#C5D0DB" }, { x: 13, y: 15, color: "#C4CFDA" }, { x: 14, y: 15, color: "#C2CDD9" }, { x: 15, y: 15, color: "#C1CCD8" }, { x: 16, y: 15, color: "#BFCBD7" },
            { x: 17, y: 15, color: "#BECAD6" }, { x: 18, y: 15, color: "#BCC8D5" }, { x: 5, y: 16, color: "#CDD6E0" }, { x: 6, y: 16, color: "#CBD5DF" }, { x: 7, y: 16, color: "#CAD4DE" }, { x: 8, y: 16, color: "#C8D2DD" }, { x: 10, y: 16, color: "#C5D0DB" }, { x: 11, y: 16, color: "#C4CFDA" },
            { x: 12, y: 16, color: "#C2CDD9" }, { x: 13, y: 16, color: "#C0CCD8" }, { x: 14, y: 16, color: "#BFCBD7" }, { x: 15, y: 16, color: "#BDC9D6" }, { x: 16, y: 16, color: "#BCC8D5" }, { x: 17, y: 16, color: "#BAC7D4" }, { x: 18, y: 16, color: "#B8C5D3" }, { x: 5, y: 17, color: "#CAD3DE" },
            { x: 6, y: 17, color: "#C8D2DD" }, { x: 7, y: 17, color: "#C6D1DC" }, { x: 8, y: 17, color: "#C5D0DB" }, { x: 15, y: 17, color: "#BAC6D3" }, { x: 16, y: 17, color: "#B8C5D2" }, { x: 17, y: 17, color: "#B7C4D1" }, { x: 18, y: 17, color: "#B5C3D0" }, { x: 5, y: 18, color: "#C6D1DB" },
            { x: 6, y: 18, color: "#C4CFDA" }, { x: 7, y: 18, color: "#C3CED9" }, { x: 15, y: 18, color: "#B6C4D1" }, { x: 16, y: 18, color: "#B5C2D0" }, { x: 17, y: 18, color: "#B3C1CF" }, { x: 18, y: 18, color: "#B2C0CE" }, { x: 19, y: 18, color: "#B0BECD" }, { x: 4, y: 19, color: "#C4CFDA" },
            { x: 5, y: 19, color: "#C3CED9" }, { x: 6, y: 19, color: "#C1CCD8" }, { x: 7, y: 19, color: "#BFCBD7" }, { x: 17, y: 19, color: "#B0BECD" }, { x: 18, y: 19, color: "#AEBDCC" }, { x: 19, y: 19, color: "#ADBCCB" }
        ])
    },
    {
        id: "arc_badge",
        name: "Arc Badge",
        category: "Arc",
        width: 24,
        height: 24,
        data: createGrid(24, 24, [
            { x: 0, y: 0, color: "#030D1E" }, { x: 1, y: 0, color: "#030D1E" }, { x: 2, y: 0, color: "#030D1E" }, { x: 3, y: 0, color: "#030D1E" }, { x: 4, y: 0, color: "#030D1E" }, { x: 5, y: 0, color: "#030D1E" }, { x: 6, y: 0, color: "#030D1E" }, { x: 7, y: 0, color: "#030D1E" },
            { x: 8, y: 0, color: "#030D1E" }, { x: 9, y: 0, color: "#030D1E" }, { x: 10, y: 0, color: "#030D1E" }, { x: 11, y: 0, color: "#030D1E" }, { x: 12, y: 0, color: "#030D1E" }, { x: 13, y: 0, color: "#030D1E" }, { x: 14, y: 0, color: "#030D1E" }, { x: 15, y: 0, color: "#030D1E" },
            { x: 16, y: 0, color: "#030D1E" }, { x: 17, y: 0, color: "#030D1E" }, { x: 18, y: 0, color: "#030D1E" }, { x: 19, y: 0, color: "#030D1E" }, { x: 20, y: 0, color: "#030D1E" }, { x: 21, y: 0, color: "#030D1E" }, { x: 22, y: 0, color: "#030D1E" }, { x: 23, y: 0, color: "#030D1E" },
            { x: 0, y: 1, color: "#030E21" }, { x: 1, y: 1, color: "#030E21" }, { x: 2, y: 1, color: "#030E21" }, { x: 3, y: 1, color: "#030E21" }, { x: 4, y: 1, color: "#030E21" }, { x: 5, y: 1, color: "#030E21" }, { x: 6, y: 1, color: "#030E21" }, { x: 7, y: 1, color: "#030E21" },
            { x: 8, y: 1, color: "#030E21" }, { x: 9, y: 1, color: "#030E21" }, { x: 10, y: 1, color: "#030E21" }, { x: 11, y: 1, color: "#030E21" }, { x: 12, y: 1, color: "#030E21" }, { x: 13, y: 1, color: "#030E21" }, { x: 14, y: 1, color: "#030E21" }, { x: 15, y: 1, color: "#030E21" },
            { x: 16, y: 1, color: "#030E21" }, { x: 17, y: 1, color: "#030E21" }, { x: 18, y: 1, color: "#030E21" }, { x: 19, y: 1, color: "#030E21" }, { x: 20, y: 1, color: "#030E21" }, { x: 21, y: 1, color: "#030E21" }, { x: 22, y: 1, color: "#030E21" }, { x: 23, y: 1, color: "#030E21" },
            { x: 0, y: 2, color: "#041024" }, { x: 1, y: 2, color: "#041024" }, { x: 2, y: 2, color: "#041024" }, { x: 3, y: 2, color: "#041024" }, { x: 4, y: 2, color: "#041024" }, { x: 5, y: 2, color: "#041024" }, { x: 6, y: 2, color: "#041024" }, { x: 7, y: 2, color: "#041024" },
            { x: 8, y: 2, color: "#041024" }, { x: 9, y: 2, color: "#041024" }, { x: 10, y: 2, color: "#041024" }, { x: 11, y: 2, color: "#041024" }, { x: 12, y: 2, color: "#041024" }, { x: 13, y: 2, color: "#041024" }, { x: 14, y: 2, color: "#041024" }, { x: 15, y: 2, color: "#041024" },
            { x: 16, y: 2, color: "#041024" }, { x: 17, y: 2, color: "#041024" }, { x: 18, y: 2, color: "#041024" }, { x: 19, y: 2, color: "#041024" }, { x: 20, y: 2, color: "#041024" }, { x: 21, y: 2, color: "#041024" }, { x: 22, y: 2, color: "#041024" }, { x: 23, y: 2, color: "#041024" },
            { x: 0, y: 3, color: "#041227" }, { x: 1, y: 3, color: "#041227" }, { x: 2, y: 3, color: "#041227" }, { x: 3, y: 3, color: "#041227" }, { x: 4, y: 3, color: "#041227" }, { x: 5, y: 3, color: "#041227" }, { x: 6, y: 3, color: "#041227" }, { x: 7, y: 3, color: "#041227" },
            { x: 8, y: 3, color: "#041227" }, { x: 9, y: 3, color: "#041227" }, { x: 10, y: 3, color: "#041227" }, { x: 11, y: 3, color: "#041227" }, { x: 12, y: 3, color: "#041227" }, { x: 13, y: 3, color: "#041227" }, { x: 14, y: 3, color: "#041227" }, { x: 15, y: 3, color: "#041227" },
            { x: 16, y: 3, color: "#041227" }, { x: 17, y: 3, color: "#041227" }, { x: 18, y: 3, color: "#041227" }, { x: 19, y: 3, color: "#041227" }, { x: 20, y: 3, color: "#041227" }, { x: 21, y: 3, color: "#041227" }, { x: 22, y: 3, color: "#041227" }, { x: 23, y: 3, color: "#041227" },
            { x: 0, y: 4, color: "#05142A" }, { x: 1, y: 4, color: "#05142A" }, { x: 2, y: 4, color: "#05142A" }, { x: 3, y: 4, color: "#05142A" }, { x: 4, y: 4, color: "#05142A" }, { x: 5, y: 4, color: "#05142A" }, { x: 6, y: 4, color: "#05142A" }, { x: 7, y: 4, color: "#05142A" },
            { x: 8, y: 4, color: "#05142A" }, { x: 9, y: 4, color: "#F0F3F7" }, { x: 10, y: 4, color: "#EFF2F6" }, { x: 11, y: 4, color: "#EDF1F5" }, { x: 12, y: 4, color: "#EBEFF4" }, { x: 13, y: 4, color: "#EAEEF3" }, { x: 14, y: 4, color: "#E8EDF2" }, { x: 15, y: 4, color: "#05142A" },
            { x: 16, y: 4, color: "#05142A" }, { x: 17, y: 4, color: "#05142A" }, { x: 18, y: 4, color: "#05142A" }, { x: 19, y: 4, color: "#05142A" }, { x: 20, y: 4, color: "#05142A" }, { x: 21, y: 4, color: "#05142A" }, { x: 22, y: 4, color: "#05142A" }, { x: 23, y: 4, color: "#05142A" },
            { x: 0, y: 5, color: "#06162D" }, { x: 1, y: 5, color: "#06162D" }, { x: 2, y: 5, color: "#06162D" }, { x: 3, y: 5, color: "#06162D" }, { x: 4, y: 5, color: "#06162D" }, { x: 5, y: 5, color: "#06162D" }, { x: 6, y: 5, color: "#06162D" }, { x: 7, y: 5, color: "#06162D" },
            { x: 8, y: 5, color: "#EEF2F6" }, { x: 9, y: 5, color: "#EDF0F5" }, { x: 10, y: 5, color: "#EBEFF4" }, { x: 11, y: 5, color: "#EAEEF3" }, { x: 12, y: 5, color: "#E8ECF2" }, { x: 13, y: 5, color: "#E6EBF1" }, { x: 14, y: 5, color: "#E5EAF0" }, { x: 15, y: 5, color: "#E3E9EF" },
            { x: 16, y: 5, color: "#06162D" }, { x: 17, y: 5, color: "#06162D" }, { x: 18, y: 5, color: "#06162D" }, { x: 19, y: 5, color: "#06162D" }, { x: 20, y: 5, color: "#06162D" }, { x: 21, y: 5, color: "#06162D" }, { x: 22, y: 5, color: "#06162D" }, { x: 23, y: 5, color: "#06162D" },
            { x: 0, y: 6, color: "#061830" }, { x: 1, y: 6, color: "#061830" }, { x: 2, y: 6, color: "#061830" }, { x: 3, y: 6, color: "#061830" }, { x: 4, y: 6, color: "#061830" }, { x: 5, y: 6, color: "#061830" }, { x: 6, y: 6, color: "#061830" }, { x: 7, y: 6, color: "#061830" },
            { x: 8, y: 6, color: "#EBEFF4" }, { x: 9, y: 6, color: "#E9EEF3" }, { x: 10, y: 6, color: "#E8ECF2" }, { x: 11, y: 6, color: "#E6EBF0" }, { x: 12, y: 6, color: "#E5EAEF" }, { x: 13, y: 6, color: "#E3E8EE" }, { x: 14, y: 6, color: "#E1E7ED" }, { x: 15, y: 6, color: "#E0E6EC" },
            { x: 16, y: 6, color: "#061830" }, { x: 17, y: 6, color: "#061830" }, { x: 18, y: 6, color: "#061830" }, { x: 19, y: 6, color: "#061830" }, { x: 20, y: 6, color: "#061830" }, { x: 21, y: 6, color: "#061830" }, { x: 22, y: 6, color: "#061830" }, { x: 23, y: 6, color: "#061830" },
            { x: 0, y: 7, color: "#071A33" }, { x: 1, y: 7, color: "#071A33" }, { x: 2, y: 7, color: "#071A33" }, { x: 3, y: 7, color: "#071A33" }, { x: 4, y: 7, color: "#071A33" }, { x: 5, y: 7, color: "#071A33" }, { x: 6, y: 7, color: "#071A33" }, { x: 7, y: 7, color: "#E9EDF2" },
            { x: 8, y: 7, color: "#E7ECF1" }, { x: 9, y: 7, color: "#E6EBF0" }, { x: 10, y: 7, color: "#E4E9EF" }, { x: 11, y: 7, color: "#071A33" }, { x: 12, y: 7, color: "#071A33" }, { x: 13, y: 7, color: "#DFE5EC" }, { x: 14, y: 7, color: "#DEE4EB" }, { x: 15, y: 7, color: "#DCE3EA" },
            { x: 16, y: 7, color: "#DBE2E9" }, { x: 17, y: 7, color: "#071A33" }, { x: 18, y: 7, color: "#071A33" }, { x: 19, y: 7, color: "#071A33" }, { x: 20, y: 7, color: "#071A33" }, { x: 21, y: 7, color: "#071A33" }, { x: 22, y: 7, color: "#071A33" }, { x: 23, y: 7, color: "#071A33" },
            { x: 0, y: 8, color: "#081C36" }, { x: 1, y: 8, color: "#081C36" }, { x: 2, y: 8, color: "#081C36" }, { x: 3, y: 8, color: "#081C36" }, { x: 4, y: 8, color: "#081C36" }, { x: 5, y: 8, color: "#081C36" }, { x: 6, y: 8, color: "#081C36" }, { x: 7, y: 8, color: "#E5EAF0" },
            { x: 8, y: 8, color: "#E4E9EF" }, { x: 9, y: 8, color: "#E2E8EE" }, { x: 10, y: 8, color: "#081C36" }, { x: 11, y: 8, color: "#081C36" }, { x: 12, y: 8, color: "#081C36" }, { x: 13, y: 8, color: "#DCE3EA" }, { x: 14, y: 8, color: "#DAE1E9" }, { x: 15, y: 8, color: "#D9E0E8" },
            { x: 16, y: 8, color: "#D7DFE7" }, { x: 17, y: 8, color: "#081C36" }, { x: 18, y: 8, color: "#081C36" }, { x: 19, y: 8, color: "#081C36" }, { x: 20, y: 8, color: "#081C36" }, { x: 21, y: 8, color: "#081C36" }, { x: 22, y: 8, color: "#081C36" }, { x: 23, y: 8, color: "#081C36" },
            { x: 0, y: 9, color: "#081E39" }, { x: 1, y: 9, color: "#081E39" }, { x: 2, y: 9, color: "#081E39" }, { x: 3, y: 9, color: "#081E39" }, { x: 4, y: 9, color: "#081E39" }, { x: 5, y: 9, color: "#081E39" }, { x: 6, y: 9, color: "#081E39" }, { x: 7, y: 9, color: "#E2E8EE" },
            { x: 8, y: 9, color: "#E0E6ED" }, { x: 9, y: 9, color: "#DFE5EC" }, { x: 10, y: 9, color: "#081E39" }, { x: 11, y: 9, color: "#081E39" }, { x: 12, y: 9, color: "#081E39" }, { x: 13, y: 9, color: "#081E39" }, { x: 14, y: 9, color: "#D7DFE7" }, { x: 15, y: 9, color: "#D5DDE6" },
            { x: 16, y: 9, color: "#D4DCE5" }, { x: 17, y: 9, color: "#081E39" }, { x: 18, y: 9, color: "#081E39" }, { x: 19, y: 9, color: "#081E39" }, { x: 20, y: 9, color: "#081E39" }, { x: 21, y: 9, color: "#081E39" }, { x: 22, y: 9, color: "#081E39" }, { x: 23, y: 9, color: "#081E39" },
            { x: 0, y: 10, color: "#091F3C" }, { x: 1, y: 10, color: "#091F3C" }, { x: 2, y: 10, color: "#091F3C" }, { x: 3, y: 10, color: "#091F3C" }, { x: 4, y: 10, color: "#091F3C" }, { x: 5, y: 10, color: "#091F3C" }, { x: 6, y: 10, color: "#E0E6ED" }, { x: 7, y: 10, color: "#DFE5EC" },
            { x: 8, y: 10, color: "#DDE3EB" }, { x: 9, y: 10, color: "#DBE2E9" }, { x: 10, y: 10, color: "#091F3C" }, { x: 11, y: 10, color: "#091F3C" }, { x: 12, y: 10, color: "#091F3C" }, { x: 13, y: 10, color: "#091F3C" }, { x: 14, y: 10, color: "#D4DCE4" }, { x: 15, y: 10, color: "#D2DAE3" },
            { x: 16, y: 10, color: "#D0D9E2" }, { x: 17, y: 10, color: "#CFD8E1" }, { x: 18, y: 10, color: "#091F3C" }, { x: 19, y: 10, color: "#091F3C" }, { x: 20, y: 10, color: "#091F3C" }, { x: 21, y: 10, color: "#091F3C" }, { x: 22, y: 10, color: "#091F3C" }, { x: 23, y: 10, color: "#091F3C" },
            { x: 0, y: 11, color: "#09213F" }, { x: 1, y: 11, color: "#09213F" }, { x: 2, y: 11, color: "#09213F" }, { x: 3, y: 11, color: "#09213F" }, { x: 4, y: 11, color: "#09213F" }, { x: 5, y: 11, color: "#09213F" }, { x: 6, y: 11, color: "#DDE3EA" }, { x: 7, y: 11, color: "#DBE2E9" },
            { x: 8, y: 11, color: "#DAE1E8" }, { x: 9, y: 11, color: "#D8DFE7" }, { x: 10, y: 11, color: "#09213F" }, { x: 11, y: 11, color: "#09213F" }, { x: 12, y: 11, color: "#09213F" }, { x: 13, y: 11, color: "#09213F" }, { x: 14, y: 11, color: "#D0D9E2" }, { x: 15, y: 11, color: "#CFD8E1" },
            { x: 16, y: 11, color: "#CDD6E0" }, { x: 17, y: 11, color: "#CBD5DF" }, { x: 18, y: 11, color: "#09213F" }, { x: 19, y: 11, color: "#09213F" }, { x: 20, y: 11, color: "#09213F" }, { x: 21, y: 11, color: "#09213F" }, { x: 22, y: 11, color: "#09213F" }, { x: 23, y: 11, color: "#09213F" },
            { x: 0, y: 12, color: "#0A2342" }, { x: 1, y: 12, color: "#0A2342" }, { x: 2, y: 12, color: "#0A2342" }, { x: 3, y: 12, color: "#0A2342" }, { x: 4, y: 12, color: "#0A2342" }, { x: 5, y: 12, color: "#0A2342" }, { x: 6, y: 12, color: "#D9E0E8" }, { x: 7, y: 12, color: "#D8DFE7" },
            { x: 8, y: 12, color: "#D6DEE6" }, { x: 9, y: 12, color: "#0A2342" }, { x: 10, y: 12, color: "#0A2342" }, { x: 11, y: 12, color: "#0A2342" }, { x: 12, y: 12, color: "#0A2342" }, { x: 13, y: 12, color: "#0A2342" }, { x: 14, y: 12, color: "#CDD6E0" }, { x: 15, y: 12, color: "#CBD5DF" },
            { x: 16, y: 12, color: "#C9D3DE" }, { x: 17, y: 12, color: "#C8D2DD" }, { x: 18, y: 12, color: "#0A2342" }, { x: 19, y: 12, color: "#0A2342" }, { x: 20, y: 12, color: "#0A2342" }, { x: 21, y: 12, color: "#0A2342" }, { x: 22, y: 12, color: "#0A2342" }, { x: 23, y: 12, color: "#0A2342" },
            { x: 0, y: 13, color: "#0C2646" }, { x: 1, y: 13, color: "#0C2646" }, { x: 2, y: 13, color: "#0C2646" }, { x: 3, y: 13, color: "#0C2646" }, { x: 4, y: 13, color: "#0C2646" }, { x: 5, y: 13, color: "#0C2646" }, { x: 6, y: 13, color: "#D6DEE6" }, { x: 7, y: 13, color: "#D4DCE5" },
            { x: 8, y: 13, color: "#D3DBE4" }, { x: 9, y: 13, color: "#0C2646" }, { x: 10, y: 13, color: "#0C2646" }, { x: 11, y: 13, color: "#0C2646" }, { x: 12, y: 13, color: "#0C2646" }, { x: 13, y: 13, color: "#0C2646" }, { x: 14, y: 13, color: "#0C2646" }, { x: 15, y: 13, color: "#C8D2DD" },
            { x: 16, y: 13, color: "#C6D1DB" }, { x: 17, y: 13, color: "#C4CFDA" }, { x: 18, y: 13, color: "#0C2646" }, { x: 19, y: 13, color: "#0C2646" }, { x: 20, y: 13, color: "#0C2646" }, { x: 21, y: 13, color: "#0C2646" }, { x: 22, y: 13, color: "#0C2646" }, { x: 23, y: 13, color: "#0C2646" },
            { x: 0, y: 14, color: "#102C4C" }, { x: 1, y: 14, color: "#102C4C" }, { x: 2, y: 14, color: "#102C4C" }, { x: 3, y: 14, color: "#102C4C" }, { x: 4, y: 14, color: "#102C4C" }, { x: 5, y: 14, color: "#D4DCE5" }, { x: 6, y: 14, color: "#D2DBE4" }, { x: 7, y: 14, color: "#D1D9E2" },
            { x: 8, y: 14, color: "#CFD8E1" }, { x: 9, y: 14, color: "#102C4C" }, { x: 10, y: 14, color: "#CCD5DF" }, { x: 11, y: 14, color: "#CAD4DE" }, { x: 12, y: 14, color: "#C9D3DD" }, { x: 13, y: 14, color: "#C7D2DC" }, { x: 14, y: 14, color: "#C6D0DB" }, { x: 15, y: 14, color: "#C4CFDA" },
            { x: 16, y: 14, color: "#C3CED9" }, { x: 17, y: 14, color: "#C1CCD8" }, { x: 18, y: 14, color: "#BFCBD7" }, { x: 19, y: 14, color: "#102C4C" }, { x: 20, y: 14, color: "#102C4C" }, { x: 21, y: 14, color: "#102C4C" }, { x: 22, y: 14, color: "#102C4C" }, { x: 23, y: 14, color: "#102C4C" },
            { x: 0, y: 15, color: "#143151" }, { x: 1, y: 15, color: "#143151" }, { x: 2, y: 15, color: "#143151" }, { x: 3, y: 15, color: "#143151" }, { x: 4, y: 15, color: "#143151" }, { x: 5, y: 15, color: "#D0D9E2" }, { x: 6, y: 15, color: "#CFD8E1" }, { x: 7, y: 15, color: "#CDD7E0" },
            { x: 8, y: 15, color: "#CCD5DF" }, { x: 9, y: 15, color: "#143151" }, { x: 10, y: 15, color: "#C9D3DD" }, { x: 11, y: 15, color: "#C7D1DC" }, { x: 12, y: 15, color: "#C5D0DB" }, { x: 13, y: 15, color: "#C4CFDA" }, { x: 14, y: 15, color: "#C2CDD9" }, { x: 15, y: 15, color: "#C1CCD8" },
            { x: 16, y: 15, color: "#BFCBD7" }, { x: 17, y: 15, color: "#BECAD6" }, { x: 18, y: 15, color: "#BCC8D5" }, { x: 19, y: 15, color: "#143151" }, { x: 20, y: 15, color: "#143151" }, { x: 21, y: 15, color: "#143151" }, { x: 22, y: 15, color: "#143151" }, { x: 23, y: 15, color: "#143151" },
            { x: 0, y: 16, color: "#183657" }, { x: 1, y: 16, color: "#183657" }, { x: 2, y: 16, color: "#183657" }, { x: 3, y: 16, color: "#183657" }, { x: 4, y: 16, color: "#183657" }, { x: 5, y: 16, color: "#CDD6E0" }, { x: 6, y: 16, color: "#CBD5DF" }, { x: 7, y: 16, color: "#CAD4DE" },
            { x: 8, y: 16, color: "#C8D2DD" }, { x: 9, y: 16, color: "#183657" }, { x: 10, y: 16, color: "#C5D0DB" }, { x: 11, y: 16, color: "#C4CFDA" }, { x: 12, y: 16, color: "#C2CDD9" }, { x: 13, y: 16, color: "#C0CCD8" }, { x: 14, y: 16, color: "#BFCBD7" }, { x: 15, y: 16, color: "#BDC9D6" },
            { x: 16, y: 16, color: "#BCC8D5" }, { x: 17, y: 16, color: "#BAC7D4" }, { x: 18, y: 16, color: "#B8C5D3" }, { x: 19, y: 16, color: "#183657" }, { x: 20, y: 16, color: "#183657" }, { x: 21, y: 16, color: "#183657" }, { x: 22, y: 16, color: "#183657" }, { x: 23, y: 16, color: "#183657" },
            { x: 0, y: 17, color: "#1D3C5C" }, { x: 1, y: 17, color: "#1D3C5C" }, { x: 2, y: 17, color: "#1D3C5C" }, { x: 3, y: 17, color: "#1D3C5C" }, { x: 4, y: 17, color: "#1D3C5C" }, { x: 5, y: 17, color: "#CAD3DE" }, { x: 6, y: 17, color: "#C8D2DD" }, { x: 7, y: 17, color: "#C6D1DC" },
            { x: 8, y: 17, color: "#C5D0DB" }, { x: 9, y: 17, color: "#1D3C5C" }, { x: 10, y: 17, color: "#1D3C5C" }, { x: 11, y: 17, color: "#1D3C5C" }, { x: 12, y: 17, color: "#1D3C5C" }, { x: 13, y: 17, color: "#1D3C5C" }, { x: 14, y: 17, color: "#1D3C5C" }, { x: 15, y: 17, color: "#BAC6D3" },
            { x: 16, y: 17, color: "#B8C5D2" }, { x: 17, y: 17, color: "#B7C4D1" }, { x: 18, y: 17, color: "#B5C3D0" }, { x: 19, y: 17, color: "#1D3C5C" }, { x: 20, y: 17, color: "#1D3C5C" }, { x: 21, y: 17, color: "#1D3C5C" }, { x: 22, y: 17, color: "#1D3C5C" }, { x: 23, y: 17, color: "#1D3C5C" },
            { x: 0, y: 18, color: "#214162" }, { x: 1, y: 18, color: "#214162" }, { x: 2, y: 18, color: "#214162" }, { x: 3, y: 18, color: "#214162" }, { x: 4, y: 18, color: "#214162" }, { x: 5, y: 18, color: "#C6D1DB" }, { x: 6, y: 18, color: "#C4CFDA" }, { x: 7, y: 18, color: "#C3CED9" },
            { x: 8, y: 18, color: "#214162" }, { x: 9, y: 18, color: "#214162" }, { x: 10, y: 18, color: "#214162" }, { x: 11, y: 18, color: "#214162" }, { x: 12, y: 18, color: "#214162" }, { x: 13, y: 18, color: "#214162" }, { x: 14, y: 18, color: "#214162" }, { x: 15, y: 18, color: "#B6C4D1" },
            { x: 16, y: 18, color: "#B5C2D0" }, { x: 17, y: 18, color: "#B3C1CF" }, { x: 18, y: 18, color: "#B2C0CE" }, { x: 19, y: 18, color: "#B0BECD" }, { x: 20, y: 18, color: "#214162" }, { x: 21, y: 18, color: "#214162" }, { x: 22, y: 18, color: "#214162" }, { x: 23, y: 18, color: "#214162" },
            { x: 0, y: 19, color: "#254667" }, { x: 1, y: 19, color: "#254667" }, { x: 2, y: 19, color: "#254667" }, { x: 3, y: 19, color: "#254667" }, { x: 4, y: 19, color: "#C4CFDA" }, { x: 5, y: 19, color: "#C3CED9" }, { x: 6, y: 19, color: "#C1CCD8" }, { x: 7, y: 19, color: "#BFCBD7" },
            { x: 8, y: 19, color: "#254667" }, { x: 9, y: 19, color: "#254667" }, { x: 10, y: 19, color: "#254667" }, { x: 11, y: 19, color: "#254667" }, { x: 12, y: 19, color: "#254667" }, { x: 13, y: 19, color: "#254667" }, { x: 14, y: 19, color: "#254667" }, { x: 15, y: 19, color: "#254667" },
            { x: 16, y: 19, color: "#254667" }, { x: 17, y: 19, color: "#B0BECD" }, { x: 18, y: 19, color: "#AEBDCC" }, { x: 19, y: 19, color: "#ADBCCB" }, { x: 20, y: 19, color: "#254667" }, { x: 21, y: 19, color: "#254667" }, { x: 22, y: 19, color: "#254667" }, { x: 23, y: 19, color: "#254667" },
            { x: 0, y: 20, color: "#294C6D" }, { x: 1, y: 20, color: "#294C6D" }, { x: 2, y: 20, color: "#294C6D" }, { x: 3, y: 20, color: "#294C6D" }, { x: 4, y: 20, color: "#294C6D" }, { x: 5, y: 20, color: "#294C6D" }, { x: 6, y: 20, color: "#294C6D" }, { x: 7, y: 20, color: "#294C6D" },
            { x: 8, y: 20, color: "#294C6D" }, { x: 9, y: 20, color: "#294C6D" }, { x: 10, y: 20, color: "#294C6D" }, { x: 11, y: 20, color: "#294C6D" }, { x: 12, y: 20, color: "#294C6D" }, { x: 13, y: 20, color: "#294C6D" }, { x: 14, y: 20, color: "#294C6D" }, { x: 15, y: 20, color: "#294C6D" },
            { x: 16, y: 20, color: "#294C6D" }, { x: 17, y: 20, color: "#294C6D" }, { x: 18, y: 20, color: "#294C6D" }, { x: 19, y: 20, color: "#294C6D" }, { x: 20, y: 20, color: "#294C6D" }, { x: 21, y: 20, color: "#294C6D" }, { x: 22, y: 20, color: "#294C6D" }, { x: 23, y: 20, color: "#294C6D" },
            { x: 0, y: 21, color: "#2D5172" }, { x: 1, y: 21, color: "#2D5172" }, { x: 2, y: 21, color: "#2D5172" }, { x: 3, y: 21, color: "#2D5172" }, { x: 4, y: 21, color: "#2D5172" }, { x: 5, y: 21, color: "#2D5172" }, { x: 6, y: 21, color: "#2D5172" }, { x: 7, y: 21, color: "#2D5172" },
            { x: 8, y: 21, color: "#2D5172" }, { x: 9, y: 21, color: "#2D5172" }, { x: 10, y: 21, color: "#2D5172" }, { x: 11, y: 21, color: "#2D5172" }, { x: 12, y: 21, color: "#2D5172" }, { x: 13, y: 21, color: "#2D5172" }, { x: 14, y: 21, color: "#2D5172" }, { x: 15, y: 21, color: "#2D5172" },
            { x: 16, y: 21, color: "#2D5172" }, { x: 17, y: 21, color: "#2D5172" }, { x: 18, y: 21, color: "#2D5172" }, { x: 19, y: 21, color: "#2D5172" }, { x: 20, y: 21, color: "#2D5172" }, { x: 21, y: 21, color: "#2D5172" }, { x: 22, y: 21, color: "#2D5172" }, { x: 23, y: 21, color: "#2D5172" },
            { x: 0, y: 22, color: "#315678" }, { x: 1, y: 22, color: "#315678" }, { x: 2, y: 22, color: "#315678" }, { x: 3, y: 22, color: "#315678" }, { x: 4, y: 22, color: "#315678" }, { x: 5, y: 22, color: "#315678" }, { x: 6, y: 22, color: "#315678" }, { x: 7, y: 22, color: "#315678" },
            { x: 8, y: 22, color: "#315678" }, { x: 9, y: 22, color: "#315678" }, { x: 10, y: 22, color: "#315678" }, { x: 11, y: 22, color: "#315678" }, { x: 12, y: 22, color: "#315678" }, { x: 13, y: 22, color: "#315678" }, { x: 14, y: 22, color: "#315678" }, { x: 15, y: 22, color: "#315678" },
            { x: 16, y: 22, color: "#315678" }, { x: 17, y: 22, color: "#315678" }, { x: 18, y: 22, color: "#315678" }, { x: 19, y: 22, color: "#315678" }, { x: 20, y: 22, color: "#315678" }, { x: 21, y: 22, color: "#315678" }, { x: 22, y: 22, color: "#315678" }, { x: 23, y: 22, color: "#315678" },
            { x: 0, y: 23, color: "#355C7E" }, { x: 1, y: 23, color: "#355C7E" }, { x: 2, y: 23, color: "#355C7E" }, { x: 3, y: 23, color: "#355C7E" }, { x: 4, y: 23, color: "#355C7E" }, { x: 5, y: 23, color: "#355C7E" }, { x: 6, y: 23, color: "#355C7E" }, { x: 7, y: 23, color: "#355C7E" },
            { x: 8, y: 23, color: "#355C7E" }, { x: 9, y: 23, color: "#355C7E" }, { x: 10, y: 23, color: "#355C7E" }, { x: 11, y: 23, color: "#355C7E" }, { x: 12, y: 23, color: "#355C7E" }, { x: 13, y: 23, color: "#355C7E" }, { x: 14, y: 23, color: "#355C7E" }, { x: 15, y: 23, color: "#355C7E" },
            { x: 16, y: 23, color: "#355C7E" }, { x: 17, y: 23, color: "#355C7E" }, { x: 18, y: 23, color: "#355C7E" }, { x: 19, y: 23, color: "#355C7E" }, { x: 20, y: 23, color: "#355C7E" }, { x: 21, y: 23, color: "#355C7E" }, { x: 22, y: 23, color: "#355C7E" }, { x: 23, y: 23, color: "#355C7E" },
        ])
    },
    {
        id: "circle_logo",
        name: "Circle Logo",
        category: "Arc",
        width: 24,
        height: 24,
        data: createGrid(24, 24, [
            { x: 8, y: 1, color: "#64E1D6" }, { x: 9, y: 1, color: "#65E2D3" }, { x: 10, y: 1, color: "#67E3D1" }, { x: 11, y: 1, color: "#68E4CE" }, { x: 12, y: 1, color: "#6AE5CB" }, { x: 13, y: 1, color: "#6BE6C9" }, { x: 14, y: 1, color: "#6CE7C6" }, { x: 15, y: 1, color: "#6EE8C4" },
            { x: 6, y: 2, color: "#61DFDC" }, { x: 7, y: 2, color: "#62E0DA" }, { x: 8, y: 2, color: "#64E1D7" }, { x: 9, y: 2, color: "#65E2D4" }, { x: 10, y: 2, color: "#66E3D2" }, { x: 11, y: 2, color: "#68E4CF" }, { x: 12, y: 2, color: "#69E4CC" }, { x: 13, y: 2, color: "#6BE5CA" },
            { x: 14, y: 2, color: "#6CE6C7" }, { x: 15, y: 2, color: "#6DE7C4" }, { x: 16, y: 2, color: "#6FE8C2" }, { x: 17, y: 2, color: "#70E9BF" }, { x: 5, y: 3, color: "#5FDEE0" }, { x: 6, y: 3, color: "#60DEDD" }, { x: 7, y: 3, color: "#62DFDA" }, { x: 8, y: 3, color: "#63E0D8" },
            { x: 9, y: 3, color: "#64E1D5" }, { x: 14, y: 3, color: "#6BE6C8" }, { x: 15, y: 3, color: "#6DE7C5" }, { x: 16, y: 3, color: "#6EE8C3" }, { x: 17, y: 3, color: "#70E9C0" }, { x: 18, y: 3, color: "#71EABD" }, { x: 4, y: 4, color: "#5DDCE3" }, { x: 5, y: 4, color: "#5EDDE1" },
            { x: 6, y: 4, color: "#60DEDE" }, { x: 7, y: 4, color: "#61DFDB" }, { x: 16, y: 4, color: "#6EE8C4" }, { x: 17, y: 4, color: "#6FE9C1" }, { x: 3, y: 5, color: "#5BDBE7" }, { x: 4, y: 5, color: "#5DDCE4" }, { x: 5, y: 5, color: "#5EDDE1" }, { x: 15, y: 5, color: "#6CE6C7" },
            { x: 16, y: 5, color: "#6DE7C4" }, { x: 20, y: 5, color: "#62ACFF" }, { x: 2, y: 6, color: "#59DAEA" }, { x: 3, y: 6, color: "#5BDBE8" }, { x: 4, y: 6, color: "#5CDCE5" }, { x: 9, y: 6, color: "#63E0D8" }, { x: 10, y: 6, color: "#64E1D5" }, { x: 11, y: 6, color: "#66E2D2" },
            { x: 12, y: 6, color: "#67E3D0" }, { x: 13, y: 6, color: "#69E4CD" }, { x: 14, y: 6, color: "#6AE5CB" }, { x: 15, y: 6, color: "#6BE6C8" }, { x: 19, y: 6, color: "#65AAFF" }, { x: 20, y: 6, color: "#63ACFF" }, { x: 21, y: 6, color: "#61ADFF" }, { x: 2, y: 7, color: "#59D9EB" },
            { x: 3, y: 7, color: "#5ADAE8" }, { x: 4, y: 7, color: "#5CDBE6" }, { x: 7, y: 7, color: "#60DEDE" }, { x: 8, y: 7, color: "#61DFDB" }, { x: 9, y: 7, color: "#63E0D9" }, { x: 10, y: 7, color: "#64E1D6" }, { x: 11, y: 7, color: "#65E2D3" }, { x: 12, y: 7, color: "#67E3D1" },
            { x: 13, y: 7, color: "#68E4CE" }, { x: 14, y: 7, color: "#6AE5CB" }, { x: 19, y: 7, color: "#66A9FF" }, { x: 20, y: 7, color: "#64ABFF" }, { x: 21, y: 7, color: "#61ACFF" }, { x: 1, y: 8, color: "#57D8EF" }, { x: 2, y: 8, color: "#58D9EC" }, { x: 3, y: 8, color: "#5ADAE9" },
            { x: 7, y: 8, color: "#5FDEDF" }, { x: 8, y: 8, color: "#61DFDC" }, { x: 9, y: 8, color: "#62E0DA" }, { x: 20, y: 8, color: "#65AAFF" }, { x: 21, y: 8, color: "#62ACFF" }, { x: 22, y: 8, color: "#60ADFF" }, { x: 1, y: 9, color: "#56D8F0" }, { x: 2, y: 9, color: "#58D9ED" },
            { x: 3, y: 9, color: "#59DAEA" }, { x: 6, y: 9, color: "#5DDDE2" }, { x: 7, y: 9, color: "#5FDEE0" }, { x: 8, y: 9, color: "#60DEDD" }, { x: 16, y: 9, color: "#6EA4FF" }, { x: 17, y: 9, color: "#6CA5FF" }, { x: 20, y: 9, color: "#66AAFF" }, { x: 21, y: 9, color: "#63ABFF" },
            { x: 22, y: 9, color: "#61ADFF" }, { x: 1, y: 10, color: "#56D8F0" }, { x: 2, y: 10, color: "#57D8EE" }, { x: 6, y: 10, color: "#5DDCE3" }, { x: 7, y: 10, color: "#5EDDE1" }, { x: 16, y: 10, color: "#6FA3FF" }, { x: 17, y: 10, color: "#6DA5FF" }, { x: 21, y: 10, color: "#64ABFF" },
            { x: 22, y: 10, color: "#62ACFF" }, { x: 1, y: 11, color: "#56D7F1" }, { x: 2, y: 11, color: "#57D8EF" }, { x: 6, y: 11, color: "#5DDCE4" }, { x: 7, y: 11, color: "#5EDDE1" }, { x: 16, y: 11, color: "#70A3FF" }, { x: 17, y: 11, color: "#6EA4FF" }, { x: 21, y: 11, color: "#65AAFF" },
            { x: 22, y: 11, color: "#63ABFF" }, { x: 1, y: 12, color: "#55D7F2" }, { x: 2, y: 12, color: "#56D8F0" }, { x: 6, y: 12, color: "#5CDCE5" }, { x: 7, y: 12, color: "#5DDDE2" }, { x: 16, y: 12, color: "#71A2FF" }, { x: 17, y: 12, color: "#6FA4FF" }, { x: 21, y: 12, color: "#66A9FF" },
            { x: 22, y: 12, color: "#64ABFF" }, { x: 1, y: 13, color: "#55D7F3" }, { x: 2, y: 13, color: "#56D8F0" }, { x: 6, y: 13, color: "#5CDBE6" }, { x: 7, y: 13, color: "#5DDCE3" }, { x: 16, y: 13, color: "#72A2FF" }, { x: 17, y: 13, color: "#70A3FF" }, { x: 21, y: 13, color: "#67A9FF" },
            { x: 22, y: 13, color: "#65AAFF" }, { x: 1, y: 14, color: "#54D6F4" }, { x: 2, y: 14, color: "#56D7F1" }, { x: 3, y: 14, color: "#57D8EF" }, { x: 6, y: 14, color: "#5BDBE7" }, { x: 7, y: 14, color: "#5DDCE4" }, { x: 15, y: 14, color: "#759FFF" }, { x: 16, y: 14, color: "#73A1FF" },
            { x: 17, y: 14, color: "#71A2FF" }, { x: 20, y: 14, color: "#6AA7FF" }, { x: 21, y: 14, color: "#68A8FF" }, { x: 22, y: 14, color: "#66A9FF" }, { x: 1, y: 15, color: "#54D6F5" }, { x: 2, y: 15, color: "#55D7F2" }, { x: 3, y: 15, color: "#56D8F0" }, { x: 14, y: 15, color: "#789DFF" },
            { x: 15, y: 15, color: "#769FFF" }, { x: 16, y: 15, color: "#74A0FF" }, { x: 20, y: 15, color: "#6BA6FF" }, { x: 21, y: 15, color: "#69A7FF" }, { x: 22, y: 15, color: "#67A9FF" }, { x: 2, y: 16, color: "#55D7F3" }, { x: 3, y: 16, color: "#56D8F0" }, { x: 4, y: 16, color: "#57D8EE" },
            { x: 9, y: 16, color: "#8496FF" }, { x: 10, y: 16, color: "#8297FF" }, { x: 11, y: 16, color: "#8099FF" }, { x: 12, y: 16, color: "#7E9AFF" }, { x: 13, y: 16, color: "#7B9BFF" }, { x: 14, y: 16, color: "#799DFF" }, { x: 15, y: 16, color: "#779EFF" }, { x: 16, y: 16, color: "#75A0FF" },
            { x: 19, y: 16, color: "#6EA4FF" }, { x: 20, y: 16, color: "#6CA5FF" }, { x: 21, y: 16, color: "#6AA7FF" }, { x: 2, y: 17, color: "#54D6F4" }, { x: 3, y: 17, color: "#56D7F1" }, { x: 4, y: 17, color: "#57D8EF" }, { x: 8, y: 17, color: "#8794FF" }, { x: 9, y: 17, color: "#8595FF" },
            { x: 10, y: 17, color: "#8396FF" }, { x: 11, y: 17, color: "#8198FF" }, { x: 12, y: 17, color: "#7F99FF" }, { x: 13, y: 17, color: "#7C9BFF" }, { x: 14, y: 17, color: "#7A9CFF" }, { x: 19, y: 17, color: "#6FA3FF" }, { x: 20, y: 17, color: "#6DA5FF" }, { x: 21, y: 17, color: "#6BA6FF" },
            { x: 3, y: 18, color: "#55D7F2" }, { x: 7, y: 18, color: "#8A92FF" }, { x: 8, y: 18, color: "#8893FF" }, { x: 18, y: 18, color: "#72A1FF" }, { x: 19, y: 18, color: "#70A3FF" }, { x: 20, y: 18, color: "#6EA4FF" }, { x: 6, y: 19, color: "#8E90FF" }, { x: 7, y: 19, color: "#8B91FF" },
            { x: 16, y: 19, color: "#789EFF" }, { x: 17, y: 19, color: "#759FFF" }, { x: 18, y: 19, color: "#73A1FF" }, { x: 19, y: 19, color: "#71A2FF" }, { x: 5, y: 20, color: "#918DFF" }, { x: 6, y: 20, color: "#8F8FFF" }, { x: 7, y: 20, color: "#8C90FF" }, { x: 8, y: 20, color: "#8A92FF" },
            { x: 9, y: 20, color: "#8893FF" }, { x: 14, y: 20, color: "#7D9AFF" }, { x: 15, y: 20, color: "#7B9CFF" }, { x: 16, y: 20, color: "#799DFF" }, { x: 17, y: 20, color: "#769FFF" }, { x: 18, y: 20, color: "#74A0FF" }, { x: 6, y: 21, color: "#8F8EFF" }, { x: 7, y: 21, color: "#8D90FF" },
            { x: 8, y: 21, color: "#8B91FF" }, { x: 9, y: 21, color: "#8993FF" }, { x: 10, y: 21, color: "#8794FF" }, { x: 11, y: 21, color: "#8595FF" }, { x: 12, y: 21, color: "#8297FF" }, { x: 13, y: 21, color: "#8098FF" }, { x: 14, y: 21, color: "#7E9AFF" }, { x: 15, y: 21, color: "#7C9BFF" },
            { x: 16, y: 21, color: "#7A9DFF" }, { x: 17, y: 21, color: "#779EFF" }, { x: 8, y: 22, color: "#8C91FF" }, { x: 9, y: 22, color: "#8A92FF" }, { x: 10, y: 22, color: "#8893FF" }, { x: 11, y: 22, color: "#8595FF" }, { x: 12, y: 22, color: "#8396FF" }, { x: 13, y: 22, color: "#8198FF" },
            { x: 14, y: 22, color: "#7F99FF" }, { x: 15, y: 22, color: "#7D9BFF" }
        ])
    }
];
