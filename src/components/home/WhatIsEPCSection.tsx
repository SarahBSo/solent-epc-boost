import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function WhatIsEPCSection() {
  const ratings = [
    { grade: "A", color: "#00AD8E", label: "92+" },
    { grade: "B", color: "#4CB748", label: "81-91" },
    { grade: "C", color: "#8BC540", label: "69-80" },
    { grade: "D", color: "#FFE500", label: "55-68" },
    { grade: "E", color: "#FCBA00", label: "39-54" },
    { grade: "F", color: "#EF7F00", label: "21-38" },
    { grade: "G", color: "#E1251B", label: "1-20" },
  ];

  return (
    <section className="section-padding bg-card">
      <div className="container-section">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-accent mb-6">
              When you need a commercial EPC
            </h2>
            <div className="space-y-4 text-foreground">
              <p>
                A commercial EPC rates how energy efficient a non-domestic building is, from A to G. You need a valid one when:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>you sell the building or a unit in it</li>
                <li>you let it, including a new tenant on an existing unit</li>
                <li>a new building is finished</li>
                <li>
                  building work changes how the building is used or how it's split into units, such as offices becoming flats above a shop
                </li>
              </ul>
              <p>
                An EPC lasts 10 years. If yours is still valid and nothing has changed, you can use it again.
              </p>
              <p>
                Letting? Commercial lets currently need a rating of E or better, and that applies to existing leases too. The Government plans to raise this to B from 2031 for rented buildings over 1,000 square metres. Smaller buildings stay at E for now.
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="mt-6">
              <Link to="/commercial-epc">More about commercial EPCs</Link>
            </Button>
          </div>

          {/* EPC Rating Graphic */}
          <div className="flex justify-center">
            <div className="bg-muted rounded-xl p-6 shadow-card">
              <h3 className="font-heading font-semibold text-center text-accent mb-4">
                EPC rating scale
              </h3>
              <div className="space-y-2">
                {ratings.map((rating, index) => (
                  <div
                    key={rating.grade}
                    className="flex items-center gap-3 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div
                      className="w-16 h-10 rounded flex items-center justify-center font-heading font-bold text-lg"
                      style={{
                        backgroundColor: rating.color,
                        color: ["D", "E"].includes(rating.grade) ? "#0A2342" : "#fff",
                        width: `${100 - index * 8}%`,
                        minWidth: "60px",
                        maxWidth: "200px",
                      }}
                    >
                      {rating.grade}
                    </div>
                    <span className="text-sm text-muted-foreground font-medium">
                      {rating.label}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground text-center mt-4">
                Higher scores = better energy efficiency
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
