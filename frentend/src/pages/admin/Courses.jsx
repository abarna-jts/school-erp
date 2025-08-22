import { useState, useEffect, useMemo, useCallback } from "react";
import CourseFilter from "./components/Cources/CourseFilter";
import DialogSlide from "../../components/Dialog";
import CourseForm from "./components/Cources/CourcesForm";

import {
  handleCloseDialog,
  handleOpenDialog,
} from "../../utils/DialogHandlers";
export default function Courses() {
  const [openDialog, setOpenDialog] = useState(false);

  const onOpenDialog = useCallback(() => {
    handleOpenDialog(setOpenDialog);
  }, [openDialog]);

  const onCloseDialog = useCallback(() => {
    handleCloseDialog(setOpenDialog);
  }, [openDialog]);

  return (
    <>
      <CourseFilter handleOpenDialog={onOpenDialog} />
      <DialogSlide title={"Add Course"} open={openDialog} handleCloseDialog={onCloseDialog}>
        <CourseForm />
      </DialogSlide>
    </>
  );
}
