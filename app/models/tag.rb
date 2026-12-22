class Tag < ApplicationRecord
  belongs_to :user
  has_and_belongs_to_many :bookmarks

  validates :name, presence: true
end
