import { useParams } from "react-router-dom";
import ExerciseShell from "../components/ExerciseShell.jsx";
import { getExercise } from "../data/exercises.js";
import Exercises from "./Exercises.jsx";

export default function ExercisePage() {
  const { id } = useParams();
  const exercise = getExercise(id);

  if (!exercise) {
    return <ExerciseShell exercise={getExercise("1")}><p>Exercice introuvable.</p></ExerciseShell>;
  }

  return (
    <ExerciseShell exercise={exercise}>
      <Exercises exercise={exercise} />
    </ExerciseShell>
  );
}
