// One line of the journey, told beside the 3D object. Readable without any 3D too.
export function StoryNote({ text }: { text: string }) {
  return <p className="story">{text}</p>;
}
