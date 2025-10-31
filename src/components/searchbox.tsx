import { cn } from "@/utils/cn";
import React from "react";
import { IoSearch } from "react-icons/io5";

type Props = {
  className?: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement> | undefined;
  onSubmit: React.FormEventHandler<HTMLFormElement> | undefined;
};

export default function SearchBox(props: Props) {
  return (
    <form 
      onSubmit={props.onSubmit} 
      className={cn(
        "flex relative items-center justify-center h-12", // Augmenté la hauteur pour un design plus grand
        props.className
      )}
    >   
      <input
        type="text"
        value={props.value}
        onChange={props.onChange}
        placeholder="Search location.."
        className="px-4 py-2 w-[250px] border border-gray-300 rounded-l-md focus:outline-none focus:border-blue-500 h-full"
      />
      <button className="px-6 py-3 bg-blue-500 text-white rounded-r-md focus:outline-none hover:bg-blue-600 h-full flex items-center justify-center">
        <IoSearch className="text-3xl" /> {/* Augmenté la taille de l'icône */}
      </button>
    </form>
  );
}