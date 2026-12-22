class Bookmark < ApplicationRecord
  belongs_to :folder, optional: true
  belongs_to :user
  has_and_belongs_to_many :tags

  normalizes :url, with: ->(url) { url.strip }

  validates :name, presence: true
  validates :url, presence: true
  validate :url_is_http, if: :url_changed?
  validate :folder_belongs_to_user

  def url_is_http
    return if url.blank?
    uri = URI.parse(url)
    errors.add(:url, :invalid) unless uri.is_a?(URI::HTTP) && uri.host.present?
  rescue URI::InvalidURIError
    errors.add(:url, :invalid)
  end

  def folder_belongs_to_user
    if folder
      errors.add(:base, "Please, use a valid folder") unless folder.user_id == user_id
    end
  end

  def domain
    url[%r{://(?:[^/?#]*@)?(?:www\.)?([^/:?#]+)}i, 1]
  end

  def owned_by?(user)
    user.present? && user.id == user_id
  end

  def editable_by?(user)
    return false if user.nil?
    folder ? folder.is_owner_or_collaborator?(user) : owned_by?(user)
  end

  def update_thumbnail
    begin
      thumbnail = LinkThumbnailer.generate(self.url)
      self.thumbnail = thumbnail.images.first.src if thumbnail.images.any?
      self.save
    rescue LinkThumbnailer::Exceptions
    end
  end
end
