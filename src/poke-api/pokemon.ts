export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;

  abilities: {
    is_hidden: boolean;
    slot: number;
    ability: {
      name: string;
      url: string;
    };
  }[];

  forms: {
    name: string;
    url: string;
  }[];

  game_indices: {
    game_index: number;
    version: {
      name: string;
      url: string;
    };
  }[];

  held_items: {
    item: {
      name: string;
      url: string;
    };
    version_details: {
      name: string;
      url: string;
    }[];
  }[];

  location_area_encounters: string;

  moves: {
    move: {
      name: string;
      url: string;
    };
    version_group_details: {
      level_learned_at: number;
      version_group: {
        name: string;
        url: string;
      };
      move_learn_method: {
        name: string;
        url: string;
      };
      order: number;
    }[];
  }[];

  species: {
    name: string;
    url: string;
  };

  sprites: PokemonSprite & {
    other: {
      dream_world: PokemonSprite;
      home: PokemonSprite;
      "official-artwork": PokemonSprite;
      showdown: PokemonSprite;
    };
    versions: {
      [key: `generation-${string}`]: {
        [key: string]: PokemonSprite;
      };
    };
  };

  cries: {
    latest: string;
    legacy: string;
  };

  stats: {
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }[];

  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];

  past_types: {
    generation: {
      name: string;
      url: string;
    };
    types: {
      slot: number;
      type: {
        name: string;
        url: string;
      };
    }[];
  }[];

  past_abilities: {
    generation: {
      name: string;
      url: string;
    };
    abilities: {
      ability: {
        name: string;
        url: string;
      } | null;
      is_hidden: boolean;
      slot: number;
    }[];
  }[];
};

export type PokemonSprite = Partial<{
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
}>;
