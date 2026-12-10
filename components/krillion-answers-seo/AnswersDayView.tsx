import AnswersHero from '@/components/krillion-answers-seo/AnswersHero';
import AnswersPlayFirst from '@/components/krillion-answers-seo/AnswersPlayFirst';
import AnswersCatalogHub from '@/components/krillion-answers-seo/AnswersCatalogHub';
import AnswersPromptJump from '@/components/krillion-answers-seo/AnswersPromptJump';
import AnswersCheatSheet from '@/components/krillion-answers-seo/AnswersCheatSheet';
import AnswersSearch from '@/components/krillion-answers-seo/AnswersSearch';
import AnswersPromptList from '@/components/krillion-answers-seo/AnswersPromptList';
import AnswersArcadeBand from '@/components/krillion-answers-seo/AnswersArcadeBand';
import AnswersGamesGrid from '@/components/krillion-answers-seo/AnswersGamesGrid';
import AnswersScoringTable from '@/components/krillion-answers-seo/AnswersScoringTable';
import AnswersCountdown from '@/components/krillion-answers-seo/AnswersCountdown';
import AnswersDiveStats from '@/components/krillion-answers-seo/AnswersDiveStats';
import AnswersFaq from '@/components/krillion-answers-seo/AnswersFaq';
import AnswersPuzzleMesh from '@/components/krillion-answers-seo/AnswersPuzzleMesh';
import AnswersSeoArticle from '@/components/krillion-answers-seo/AnswersSeoArticle';
import type {
  AnswersArchiveItem,
  AnswersDiveDay,
} from '@/lib/krillion-answers-seo/types';
import type { AnswersDateRailActive } from '@/lib/krillion-answers-seo/nav';

export default function AnswersDayView({
  day,
  railFrom,
  railActive = 'today',
  archive = [],
}: {
  day: AnswersDiveDay;
  railFrom?: AnswersDiveDay;
  railActive?: AnswersDateRailActive;
  archive?: AnswersArchiveItem[];
}) {
  return (
    <main className="min-w-0 flex-1 overflow-x-hidden bg-[#040816] text-slate-200">
        <AnswersHero
          day={day}
          railFrom={railFrom}
          railActive={railActive}
          archive={archive}
        />
        <AnswersPromptJump day={day} />
        <AnswersCheatSheet day={day} />
        <AnswersSearch day={day} />
        <AnswersPromptList day={day} />
        {/* Unique vs reference — after the dump, not above it */}
        <AnswersPlayFirst day={day} />
        <AnswersCatalogHub />
        <AnswersArcadeBand />
        <AnswersGamesGrid />
        <AnswersScoringTable />
        <AnswersCountdown />
        <AnswersDiveStats day={day} />
        <AnswersFaq day={day} />
        <AnswersPuzzleMesh />
        <AnswersSeoArticle day={day} />
    </main>
  );
}
