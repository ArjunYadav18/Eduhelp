/*
  Warnings:

  - The primary key for the `Resource` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `downloadCount` on the `Resource` table. All the data in the column will be lost.
  - You are about to drop the column `rating` on the `Resource` table. All the data in the column will be lost.
  - You are about to drop the column `views` on the `Resource` table. All the data in the column will be lost.
  - You are about to alter the column `id` on the `Resource` table. The data in that column could be lost. The data in that column will be cast from `String` to `Int`.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Resource" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "subject" TEXT,
    "fileUrl" TEXT NOT NULL,
    "originalFilename" TEXT,
    "category" TEXT NOT NULL,
    "branch" TEXT NOT NULL,
    "semester" INTEGER NOT NULL,
    "size" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME,
    "uploaderId" TEXT NOT NULL,
    CONSTRAINT "Resource_uploaderId_fkey" FOREIGN KEY ("uploaderId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Resource" ("branch", "category", "createdAt", "fileUrl", "id", "semester", "size", "subject", "title", "uploaderId") SELECT "branch", "category", "createdAt", "fileUrl", "id", "semester", "size", "subject", "title", "uploaderId" FROM "Resource";
DROP TABLE "Resource";
ALTER TABLE "new_Resource" RENAME TO "Resource";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
