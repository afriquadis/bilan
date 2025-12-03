"use client";

import React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

interface PaginationProps {
  totalItems: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
}

function generatePageRange(
  totalPages: number,
  currentPage: number,
  siblingCount: number
) {
  const totalNumbers = siblingCount * 2 + 5; // first, last, current, and siblings + two dots potentially
  if (totalNumbers >= totalPages) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
  const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

  const showLeftDots = leftSiblingIndex > 2;
  const showRightDots = rightSiblingIndex < totalPages - 1;

  const firstPageIndex = 1;
  const lastPageIndex = totalPages;

  const pages: (number | "...")[] = [];

  if (!showLeftDots && showRightDots) {
    const leftItemCount = 3 + siblingCount * 2;
    const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
    pages.push(...leftRange, "...", lastPageIndex);
  } else if (showLeftDots && !showRightDots) {
    const rightItemCount = 3 + siblingCount * 2;
    const rightRange = Array.from(
      { length: rightItemCount },
      (_, i) => totalPages - rightItemCount + 1 + i
    );
    pages.push(firstPageIndex, "...", ...rightRange);
  } else {
    const middleRange = Array.from(
      { length: rightSiblingIndex - leftSiblingIndex + 1 },
      (_, i) => leftSiblingIndex + i
    );
    pages.push(firstPageIndex, "...", ...middleRange, "...", lastPageIndex);
  }

  return pages;
}

const Pagination: React.FC<PaginationProps> = ({
  totalItems,
  currentPage,
  pageSize,
  onPageChange,
  siblingCount = 1,
}) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalPages <= 1) return null;

  const pages = generatePageRange(totalPages, currentPage, siblingCount);

  const goToPage = (page: number) => {
    const next = Math.min(Math.max(1, page), totalPages);
    if (next !== currentPage) onPageChange(next);
  };

  return (
    <nav className="mt-8 flex items-center justify-center" aria-label="Pagination">
      <div className="inline-flex items-center gap-1">
        <button
          type="button"
          onClick={() => goToPage(currentPage - 1)}
          className={`px-3 py-2 rounded-lg border text-sm inline-flex items-center gap-1 ${
            currentPage === 1
              ? "cursor-not-allowed opacity-40 border-gray-200 text-gray-400"
              : "border-gray-300 text-gray-700 hover:border-orange-300 hover:text-orange-600"
          }`}
          aria-label="Page précédente"
          disabled={currentPage === 1}
        >
          <ChevronLeftIcon className="w-4 h-4" />
          Précédent
        </button>

        {pages.map((p, idx) =>
          p === "..." ? (
            <span key={`dots-${idx}`} className="px-3 py-2 text-gray-400 select-none">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => goToPage(p as number)}
              className={`px-3 py-2 rounded-lg border text-sm ${
                p === currentPage
                  ? "bg-orange-50 border-orange-300 text-orange-700"
                  : "border-gray-300 text-gray-700 hover:border-orange-300 hover:text-orange-600"
              }`}
              aria-current={p === currentPage ? "page" : undefined}
              aria-label={`Aller à la page ${p}`}
            >
              {p}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => goToPage(currentPage + 1)}
          className={`px-3 py-2 rounded-lg border text-sm inline-flex items-center gap-1 ${
            currentPage === totalPages
              ? "cursor-not-allowed opacity-40 border-gray-200 text-gray-400"
              : "border-gray-300 text-gray-700 hover:border-orange-300 hover:text-orange-600"
          }`}
          aria-label="Page suivante"
          disabled={currentPage === totalPages}
        >
          Suivant
          <ChevronRightIcon className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
};

export default Pagination;


