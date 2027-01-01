/* eslint-disable */

export type Key = string;

/**
 * Keybindings
 */
export interface Keybindings {
  /**
   * Split pane right
   *
   * @default "CMD-D"
   */
  'pane_group:add_right'?: Key;
  /**
   * Launch configuration palette
   *
   * @default "CTRL-CMD-L"
   */
  'workspace:toggle_launch_config_palette'?: Key;
  /**
   * Open theme picker
   *
   * @default "CTRL-CMD-T"
   */
  'workspace:show_theme_chooser'?: Key;
  /**
   * Command search
   *
   * @default "CTRL-R"
   */
  'workspace:show_command_search'?: Key;
  /**
   * Workflows
   *
   * @default "CTRL-SHIFT-R"
   */
  'input:toggle_workflows'?: Key;
  /**
   * Ai command suggestions
   *
   * @default "CTRL-`"
   */
  'input:toggle_natural_language_command_search'?: Key;
  /**
   * Select the closest bookmark down
   *
   * @default "ALT-DOWN"
   */
  'terminal:select_bookmark_down'?: Key;
  /**
   * Copy command output
   *
   * @default "ALT-SHIFT-CMD-C"
   */
  'terminal:copy_outputs'?: Key;
  /**
   * Select the closest bookmark up
   *
   * @default "ALT-UP"
   */
  'terminal:select_bookmark_up'?: Key;
  /**
   * Select all blocks
   *
   * @default "CMD-A"
   */
  'terminal:select_all_blocks'?: Key;
  /**
   * Clear blocks
   *
   * @default "CMD-K"
   */
  'terminal:clear_blocks'?: Key;
  /**
   * Bookmark selected block
   *
   * @default "CMD-B"
   */
  'terminal:bookmark_selected_block'?: Key;
  /**
   * Select next block
   *
   * @default "CMD-DOWN"
   */
  'terminal:select_next_block'?: Key;
  /**
   * Reinput selected commands
   *
   * @default "CMD-I"
   */
  'terminal:reinput_commands'?: Key;
  /**
   * Focus terminal input
   *
   * @default "CMD-L"
   */
  'terminal:focus_input'?: Key;
  /**
   * Select previous block
   *
   * @default "CMD-UP"
   */
  'terminal:select_previous_block'?: Key;
  /**
   * Open block context menu
   *
   * @default "CTRL-M"
   */
  'terminal:open_block_list_context_menu_via_keybinding'?: Key;
  /**
   * Copy command
   *
   * @default "SHIFT-CMD-C"
   */
  'terminal:copy_commands'?: Key;
  /**
   * Reinput selected commands as root
   *
   * @default "SHIFT-CMD-I"
   */
  'terminal:reinput_commands_with_sudo'?: Key;
  /**
   * Share selected block
   *
   * @default "SHIFT-CMD-S"
   */
  'terminal:open_share_modal'?: Key;
  /**
   * Expand selected blocks below
   *
   * @default "SHIFT-DOWN"
   */
  'terminal:expand_block_selection_below'?: Key;
  /**
   * Expand selected blocks above
   *
   * @default "SHIFT-UP"
   */
  'terminal:expand_block_selection_above'?: Key;
  /**
   * Delete word left
   *
   * @default "ALT-BACKSPACE"
   */
  'editor:delete_word_left'?: Key;
  /**
   * Fold selected ranges
   *
   * @default "ALT-CMD-F"
   */
  'editor_view:fold_selected_ranges'?: Key;
  /**
   * Fold
   *
   * @default "ALT-CMD-["
   */
  'editor_view:fold'?: Key;
  /**
   * Unfold
   *
   * @default "ALT-CMD-]"
   */
  'editor_view:unfold'?: Key;
  /**
   * Delete word right
   *
   * @default "ALT-DELETE"
   */
  'editor:delete_word_right'?: Key;
  /**
   * Select all
   *
   * @default "CMD-A"
   */
  'editor_view:select_all'?: Key;
  /**
   * Delete all left
   *
   * @default "CMD-BACKSPACE"
   */
  'editor_view:delete_all_left'?: Key;
  /**
   * Delete all right
   *
   * @default "CMD-DELETE"
   */
  'editor_view:delete_all_right'?: Key;
  /**
   * Move cursor to the bottom
   *
   * @default "CMD-DOWN"
   */
  'editor_view:cmd_down'?: Key;
  /**
   * Inspect command
   *
   * @default "CMD-I"
   */
  'editor_view:cmd_i'?: Key;
  /**
   * Home
   *
   * @default "CMD-LEFT"
   */
  'editor_view:home'?: Key;
  /**
   * End
   *
   * @default "CMD-RIGHT"
   */
  'editor_view:end'?: Key;
  /**
   * Move to start of line
   *
   * @default "CTRL-A"
   */
  'editor_view:move_to_line_start'?: Key;
  /**
   * Move cursor left
   *
   * @default "CTRL-B"
   */
  'editor_view:left'?: Key;
  /**
   * Clear command editor
   *
   * @default "CTRL-C"
   */
  'editor_view:clear_buffer'?: Key;
  /**
   * Delete
   *
   * @default "CTRL-D"
   */
  'editor_view:delete'?: Key;
  /**
   * Move to end of line
   *
   * @default "CTRL-E"
   */
  'editor_view:move_to_line_end'?: Key;
  /**
   * Move cursor right / accept autosuggestion
   *
   * @default "CTRL-F"
   */
  'editor_view:right'?: Key;
  /**
   * Add selection for next occurrence
   *
   * @default "CTRL-G"
   */
  'editor_view:add_next_occurrence'?: Key;
  /**
   * Remove the previous character
   *
   * @default "CTRL-H"
   */
  'editor_view:backspace'?: Key;
  /**
   * Insert newline
   *
   * @default "CTRL-J"
   */
  'editor_view:insert_newline'?: Key;
  /**
   * Cut all right
   *
   * @default "CTRL-K"
   */
  'editor_view:cut_all_right'?: Key;
  /**
   * Clear screen
   *
   * @default "CTRL-L"
   */
  'input:clear_screen'?: Key;
  /**
   * Move cursor down
   *
   * @default "CTRL-N"
   */
  'editor_view:down'?: Key;
  /**
   * Move cursor up
   *
   * @default "CTRL-P"
   */
  'editor_view:up'?: Key;
  /**
   * Select to start of line
   *
   * @default "CTRL-SHIFT-A"
   */
  'editor_view:select_to_line_start'?: Key;
  /**
   * Select one character to the left
   *
   * @default "CTRL-SHIFT-B"
   */
  'editor_view:select_left'?: Key;
  /**
   * Add cursor below
   *
   * @default "CTRL-SHIFT-DOWN"
   */
  'editor_view:add_cursor_below'?: Key;
  /**
   * Select to end of line
   *
   * @default "CTRL-SHIFT-E"
   */
  'editor:select_to_line_end'?: Key;
  /**
   * Select one character to the right
   *
   * @default "CTRL-SHIFT-F"
   */
  'editor:select_right'?: Key;
  /**
   * Select down
   *
   * @default "CTRL-SHIFT-N"
   */
  'editor_view:select_down'?: Key;
  /**
   * Select up
   *
   * @default "CTRL-SHIFT-P"
   */
  'editor_view:select_up'?: Key;
  /**
   * Add cursor above
   *
   * @default "CTRL-SHIFT-UP"
   */
  'editor_view:add_cursor_above'?: Key;
  /**
   * Copy and clear selected lines
   *
   * @default "CTRL-U"
   */
  'editor_view:clear_and_copy_lines'?: Key;
  /**
   * Cut word left
   *
   * @default "CTRL-W"
   */
  'editor_view:cut_word_left'?: Key;
  /**
   * Insert last word of previous command
   *
   * @default "META-."
   */
  'editor:insert_last_word_previous_command'?: Key;
  /**
   * Move to the start of the paragraph
   *
   * @default "META-A"
   */
  'editor_view:move_to_paragraph_start'?: Key;
  /**
   * Move backward one word
   *
   * @default "META-B"
   */
  'editor_view:move_backward_one_word'?: Key;
  /**
   * Cut word right
   *
   * @default "META-D"
   */
  'editor_view:cut_word_right'?: Key;
  /**
   * Move to the end of the paragraph
   *
   * @default "META-E"
   */
  'editor_view:move_to_paragraph_end'?: Key;
  /**
   * Move forward one word
   *
   * @default "META-F"
   */
  'editor_view:move_forward_one_word'?: Key;
  /**
   * Move backward one subword
   *
   * @default "CTRL-OPT-LEFT"
   */
  'editor_view:move_backward_one_subword'?: Key;
  /**
   * Move forward one subword
   *
   * @default "CTRL-OPT-RIGHT"
   */
  'editor_view:move_forward_one_subword'?: Key;
  /**
   * Clear selected lines
   *
   * @default "SHIFT-CMD-K"
   */
  'editor_view:clear_lines'?: Key;
  /**
   * Move to the start of the buffer
   *
   * @default "SHIFT-META-<"
   */
  'editor_view:move_to_buffer_start'?: Key;
  /**
   * Move to the end of the buffer
   *
   * @default "SHIFT-META->"
   */
  'editor_view:move_to_buffer_end'?: Key;
  /**
   * Select one word to the left
   *
   * @default "SHIFT-META-B"
   */
  'editor_view:select_left_by_word'?: Key;
  /**
   * Select one word to the right
   *
   * @default "SHIFT-META-F"
   */
  'editor_view:select_right_by_word'?: Key;
  /**
   * Switch panes down
   *
   * @default "ALT-CMD-DOWN"
   */
  'pane_group:navigate_down'?: Key;
  /**
   * Switch panes left
   *
   * @default "ALT-CMD-LEFT"
   */
  'pane_group:navigate_left'?: Key;
  /**
   * Switch panes right
   *
   * @default "ALT-CMD-RIGHT"
   */
  'pane_group:navigate_right'?: Key;
  /**
   * Switch panes up
   *
   * @default "ALT-CMD-UP"
   */
  'pane_group:navigate_up'?: Key;
  /**
   * [a11y] set concise accessibility announcements
   *
   * @default "ALT-CMD-V"
   */
  'workspace:set_a11y_concise_verbosity_level'?: Key;
  /**
   * [a11y] set verbose accessibility announcements
   *
   * @default "ALT-CMD-V"
   */
  'workspace:set_a11y_verbose_verbosity_level'?: Key;
  /**
   * Open settings
   *
   * @default "CMD-,"
   */
  'workspace:show_settings_modal'?: Key;
  /**
   * Open settings: account
   *
   * @default "CMD-,"
   */
  'workspace:show_settings_account_page'?: Key;
  /**
   * Find the next occurrence of your search query
   *
   * @default "CMD-G"
   */
  'find:find_next_occurrence'?: Key;
  /**
   * Toggle command palette
   *
   * @default "CMD-P"
   */
  'workspace:toggle_command_palette'?: Key;
  /**
   * Toggle mouse reporting
   *
   * @default "CMD-R"
   */
  'workspace:toggle_mouse_reporting'?: Key;
  /**
   * Activate previous pane
   *
   * @default "CMD-["
   */
  'pane_group:navigate_prev'?: Key;
  /**
   * Activate next pane
   *
   * @default "CMD-]"
   */
  'pane_group:navigate_next'?: Key;
  /**
   * Resize pane > move divider down
   *
   * @default "CTRL-CMD-DOWN"
   */
  'pane_group:resize_down'?: Key;
  /**
   * Open keybindings editor
   *
   * @default "CTRL-CMD-K"
   */
  'workspace:show_keybinding_settings'?: Key;
  /**
   * Resize pane > move divider left
   *
   * @default "CTRL-CMD-LEFT"
   */
  'pane_group:resize_left'?: Key;
  /**
   * Resize pane > move divider right
   *
   * @default "CTRL-CMD-RIGHT"
   */
  'pane_group:resize_right'?: Key;
  /**
   * Resize pane > move divider up
   *
   * @default "CTRL-CMD-UP"
   */
  'pane_group:resize_up'?: Key;
  /**
   * Open resource center
   *
   * @default "CTRL-SHIFT-?"
   */
  'workspace:toggle_resource_center'?: Key;
  /**
   * Split pane down
   *
   * @default "SHIFT-CMD-D"
   */
  'pane_group:add_down'?: Key;
  /**
   * Toggle maximize active pane
   *
   * @default "SHIFT-CMD-ENTER"
   */
  'pane_group:toggle_maximize_pane'?: Key;
  /**
   * Find the previous occurrence of your search query
   *
   * @default "SHIFT-CMD-G"
   */
  'find:find_prev_occurrence'?: Key;
  /**
   * Toggle navigation palette
   *
   * @default "SHIFT-CMD-P"
   */
  'workspace:toggle_navigation_palette'?: Key;
  /**
   * Decrease font size
   *
   * @default "CMD--"
   */
  'workspace:decrease_font_size'?: Key;
  /**
   * Reset font size to default
   *
   * @default "CMD-0"
   */
  'workspace:reset_font_size'?: Key;
  /**
   * Switch to 1st tab
   *
   * @default "CMD-1"
   */
  'workspace:activate_first_tab'?: Key;
  /**
   * Switch to 2nd tab
   *
   * @default "CMD-2"
   */
  'workspace:activate_second_tab'?: Key;
  /**
   * Switch to 3rd tab
   *
   * @default "CMD-3"
   */
  'workspace:activate_third_tab'?: Key;
  /**
   * Switch to 4th tab
   *
   * @default "CMD-4"
   */
  'workspace:activate_fourth_tab'?: Key;
  /**
   * Switch to 5th tab
   *
   * @default "CMD-5"
   */
  'workspace:activate_fifth_tab'?: Key;
  /**
   * Switch to 6th tab
   *
   * @default "CMD-6"
   */
  'workspace:activate_sixth_tab'?: Key;
  /**
   * Switch to 7th tab
   *
   * @default "CMD-7"
   */
  'workspace:activate_seventh_tab'?: Key;
  /**
   * Switch to 8th tab
   *
   * @default "CMD-8"
   */
  'workspace:activate_eighth_tab'?: Key;
  /**
   * Switch to last tab
   *
   * @default "CMD-9"
   */
  'workspace:activate_last_tab'?: Key;
  /**
   * Increase font size
   *
   * @default "CMD-="
   */
  'workspace:increase_font_size'?: Key;
  /**
   * Copy
   *
   * @default "CMD-C"
   */
  'terminal:copy'?: Key;
  /**
   * Find
   *
   * @default "CMD-F"
   */
  'terminal:find'?: Key;
  /**
   * Paste
   *
   * @default "CMD-V"
   */
  'terminal:paste'?: Key;
  /**
   * Move tab left
   *
   * @default "CTRL-SHIFT-LEFT"
   */
  'workspace:move_tab_left'?: Key;
  /**
   * Move tab right
   *
   * @default "CTRL-SHIFT-RIGHT"
   */
  'workspace:move_tab_right'?: Key;
  /**
   * Activate previous tab
   *
   * @default "SHIFT-CMD-{"
   */
  'workspace:activate_prev_tab'?: Key;
  /**
   * Activate next tab
   *
   * @default "SHIFT-CMD-}"
   */
  'workspace:activate_next_tab'?: Key;
}
