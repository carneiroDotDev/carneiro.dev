import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface CardCategoryProps {
  title: string;
  summary: string;
  date: string;
}

function CardCategory({ title, summary, date }: CardCategoryProps) {
  return (
    <Card className="w-full h-full flex flex-col hover:shadow-lg hover:shadow-amber-100 dark:border-gray-600 transition-all duration-300 ease-in-out">
      <CardHeader>
        <CardTitle
          style={{ viewTransitionName: "post-title" } as React.CSSProperties}
        >
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p>{summary}</p>
      </CardContent>
      <CardFooter>
        <time dateTime={date} className="text-xs text-gray-700 dark:text-white">
          {date}
        </time>
      </CardFooter>
    </Card>
  );
}

export default CardCategory;
