/*
  Warnings:

  - You are about to drop the `StudentTeacher` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "StudentTeacher" DROP CONSTRAINT "StudentTeacher_student_id_fkey";

-- DropForeignKey
ALTER TABLE "StudentTeacher" DROP CONSTRAINT "StudentTeacher_teacher_id_fkey";

-- DropTable
DROP TABLE "StudentTeacher";
