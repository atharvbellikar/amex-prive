import { member } from "@/data/member";
import { experiences } from "@/data/experiences";
import {
  calculateFeeCoverage,
  calculateRemainingToCoverage,
} from "@/lib/feeCoverage";
import { FeeCoverageMeter } from "./FeeCoverageMeter";
import { GoldSummary } from "./GoldSummary";
import { NextUnlock } from "./NextUnlock";
import { TonightCard } from "./TonightCard";
import { ValueThisMonth } from "./ValueThisMonth";

export function TodayScreen() {
  const coverage = calculateFeeCoverage(member.realizedValue, member.annualFee);
  const remainingValue = calculateRemainingToCoverage(
    member.realizedValue,
    member.annualFee,
  );
  const firstName = member.name.split(" ")[0];

  return (
    <div className="today-screen">
      <header className="today-greeting">
        <p className="today-greeting-title">Good evening, {firstName}.</p>
        <p className="today-location text-micro">
          {member.location.city} · {member.location.area}
        </p>
      </header>

      <FeeCoverageMeter
        coverage={coverage}
        realizedValue={member.realizedValue}
        annualFee={member.annualFee}
        remainingValue={remainingValue}
      />

      <ValueThisMonth />
      <TonightCard experience={experiences[0]} />
      <GoldSummary />
      <NextUnlock />
    </div>
  );
}
